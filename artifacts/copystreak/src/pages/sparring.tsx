import { useState } from "react";
import { useStartSparring, useGetSparringFeedback } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Loader2, Send, RefreshCw, Trophy, Target, FileText, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: string }).message;
    if (message) return message;
  }
  return fallback;
}

function GlassCard({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`glass-card rounded-2xl ${className}`} style={style}>
      {children}
    </div>
  );
}

export default function Sparring() {
  const [format, setFormat] = useState("Email Sequence");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [copyText, setCopyText] = useState("");
  const { toast } = useToast();

  const startSparring = useStartSparring();
  const getFeedback = useGetSparringFeedback();

  const handleStart = () => {
    startSparring.mutate(
      { data: { format, difficulty, niche: null } },
      {
        onSuccess: () => { setCopyText(""); getFeedback.reset(); },
        onError: (err) => toast({
          title: "Could not generate brief",
          description: getErrorMessage(err, "Check that GROQ_API_KEY is configured."),
          variant: "destructive",
        }),
      }
    );
  };

  const handleSubmit = () => {
    if (!copyText.trim() || !startSparring.data) return;
    getFeedback.mutate(
      { data: { briefId: startSparring.data.id, brief: startSparring.data, copy: copyText } },
      {
        onSuccess: () => toast({ title: "Feedback ready! Review your results." }),
        onError: (err) => toast({
          title: "Feedback failed",
          description: getErrorMessage(err, "Could not analyze your copy."),
          variant: "destructive",
        }),
      }
    );
  };

  const renderSetup = () => (
    <div className="max-w-lg mx-auto mt-10 animate-bounce-in">
      <GlassCard className="p-8">
        <div className="text-center mb-8">
          <div
            className="mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-5 text-4xl"
            style={{
              background: "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(168,85,247,0.08))",
              border: "1px solid rgba(168,85,247,0.25)",
              boxShadow: "0 4px 24px rgba(168,85,247,0.2)",
            }}
          >
            ⚔
          </div>
          <h2 className="text-2xl font-black text-white">Configure Your Spar</h2>
          <p className="text-white/40 text-sm mt-1.5">Pick a format and difficulty — then face your brief.</p>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-white/40">Copy Format</Label>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger className="glass-card border-0 text-white h-12 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Email Sequence">Email Sequence</SelectItem>
                <SelectItem value="Landing Page Hero">Landing Page Hero</SelectItem>
                <SelectItem value="Facebook Ad">Facebook Ad</SelectItem>
                <SelectItem value="Product Description">Product Description</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-white/40">Difficulty</Label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger className="glass-card border-0 text-white h-12 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Expert">Expert (Brutal Critique)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <button
            onClick={handleStart}
            disabled={startSparring.isPending}
            className="btn-glow w-full font-black text-white py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
          >
            {startSparring.isPending ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Generating brief...</>
            ) : (
              <><Zap className="w-4 h-4" /> Generate Client Brief</>
            )}
          </button>
        </div>
      </GlassCard>
    </div>
  );

  const renderEditor = () => {
    const brief = startSparring.data!;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-slide-up">
        {/* Brief sidebar */}
        <div className="lg:col-span-4">
          <GlassCard className="sticky top-4 overflow-hidden">
            <div className="p-5 border-b border-white/6">
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.2)" }}
                >
                  {brief.format}
                </span>
                <span
                  className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                    difficulty === "Expert"
                      ? "bg-red-500/15 text-red-400 border border-red-500/20"
                      : difficulty === "Intermediate"
                      ? "bg-orange-500/15 text-orange-400 border border-orange-500/20"
                      : "bg-green-500/15 text-green-400 border border-green-500/20"
                  }`}
                >
                  {difficulty}
                </span>
              </div>
              <h3 className="font-black text-white text-lg">Client Brief</h3>
              <p className="text-white/50 text-sm font-semibold mt-0.5">{brief.clientName}</p>
            </div>

            <div className="p-5 space-y-5 text-sm">
              {[
                { label: "Product", icon: <FileText className="w-3 h-3" />, value: brief.product },
                { label: "Target Audience", icon: <Target className="w-3 h-3" />, value: brief.targetAudience },
                { label: "Primary Goal", icon: <Trophy className="w-3 h-3" />, value: brief.goal },
              ].map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/30">
                    {item.icon} {item.label}
                  </div>
                  <p className="text-white/75 leading-relaxed">{item.value}</p>
                </div>
              ))}

              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/30">Key Messages</div>
                <ul className="space-y-1.5">
                  {brief.keyMessages.map((msg: string, i: number) => (
                    <li key={i} className="flex gap-2 text-white/60">
                      <span className="text-orange-400 mt-0.5 shrink-0">→</span>
                      <span>{msg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/30">Constraints</div>
                <div className="flex flex-wrap gap-2">
                  {brief.constraints.map((c: string, i: number) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono px-2 py-1 rounded-lg"
                      style={{ background: "rgba(239,68,68,0.12)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)" }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-white/6">
              <button
                onClick={() => startSparring.reset()}
                className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-white/40 hover:text-white/70 transition-colors py-2 rounded-xl hover:bg-white/5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> New Brief
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Writing panel */}
        <div className="lg:col-span-8 space-y-5">
          {getFeedback.data ? renderResults() : (
            <GlassCard className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-4 h-4 text-orange-400" />
                <h3 className="font-black text-white text-sm">Your Copy</h3>
                <span className="ml-auto text-[11px] text-white/30 font-medium">
                  {copyText.split(/\s+/).filter(w => w.length > 0).length} words
                </span>
              </div>
              <Textarea
                className="min-h-[380px] font-mono resize-none text-sm bg-transparent border-white/10 text-white placeholder:text-white/20 focus-visible:border-orange-500/40 focus-visible:ring-0 rounded-xl"
                placeholder="Start drafting your copy here..."
                value={copyText}
                onChange={e => setCopyText(e.target.value)}
                disabled={getFeedback.isPending}
              />
              <button
                onClick={handleSubmit}
                disabled={getFeedback.isPending || !copyText.trim()}
                className="btn-glow mt-4 w-full font-black text-white py-3 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none"
              >
                {getFeedback.isPending ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Evaluating your copy...</>
                ) : (
                  <><Send className="w-4 h-4" /> Submit for Review</>
                )}
              </button>
            </GlassCard>
          )}
        </div>
      </div>
    );
  };

  const renderResults = () => {
    const result = getFeedback.data!;
    const score = result.overallScore;
    const grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : "D";
    const gradeColor = score >= 80 ? "#22c55e" : score >= 60 ? "#f59e0b" : "#ef4444";

    return (
      <div className="space-y-5 animate-bounce-in">
        {/* Score card */}
        <GlassCard className="p-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(ellipse at top right, rgba(249,115,22,0.2), transparent 60%)" }} />
          <div className="relative flex items-center gap-6">
            <div className="text-center">
              <div className="text-6xl font-black" style={{ color: gradeColor }}>{grade}</div>
              <div className="text-xs text-white/30 font-semibold mt-1">Grade</div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-black text-white">Client Feedback</h3>
                <span className="text-2xl font-black" style={{ color: gradeColor }}>{score}/100</span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${score}%`,
                    background: `linear-gradient(90deg, ${gradeColor}99, ${gradeColor})`,
                    boxShadow: `0 0 12px ${gradeColor}66`,
                    transition: "width 1s cubic-bezier(0.34,1.56,0.64,1) 0.2s",
                  }}
                />
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Strengths + Weaknesses */}
        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-5" style={{ borderColor: "rgba(34,197,94,0.15)" }}>
            <h4 className="font-black text-sm text-green-400 mb-3 flex items-center gap-1.5">
              <span>✓</span> What Worked
            </h4>
            <ul className="space-y-2">
              {result.strengths.map((s: string, i: number) => (
                <li key={i} className="flex gap-2 text-xs text-white/60">
                  <span className="text-green-400 shrink-0 mt-0.5">+</span> {s}
                </li>
              ))}
            </ul>
          </GlassCard>
          <GlassCard className="p-5" style={{ borderColor: "rgba(239,68,68,0.15)" }}>
            <h4 className="font-black text-sm text-red-400 mb-3 flex items-center gap-1.5">
              <span>✗</span> Missed the Mark
            </h4>
            <ul className="space-y-2">
              {result.weaknesses.map((w: string, i: number) => (
                <li key={i} className="flex gap-2 text-xs text-white/60">
                  <span className="text-red-400 shrink-0 mt-0.5">−</span> {w}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        {/* Detailed feedback */}
        <GlassCard className="p-6">
          <h4 className="font-black text-white text-sm mb-5">Detailed Breakdown</h4>
          <div className="space-y-5">
            {result.specificFeedback.map((fb: any, i: number) => (
              <div key={i} className="space-y-2 pb-5 last:pb-0" style={{ borderBottom: i < result.specificFeedback.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                <span
                  className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg inline-block"
                  style={{ background: "rgba(249,115,22,0.1)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.15)" }}
                >
                  {fb.aspect}
                </span>
                <p className="text-sm text-white/60 leading-relaxed">{fb.comment}</p>
                <div
                  className="rounded-xl p-3 text-xs leading-relaxed"
                  style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.15)" }}
                >
                  <span className="font-black text-orange-400 block mb-1">How to fix it:</span>
                  <span className="text-white/60">{fb.improvement}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="flex gap-3">
          <button
            onClick={() => getFeedback.reset()}
            className="flex-1 py-3 rounded-xl font-bold text-sm text-white/50 hover:text-white transition-colors"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            Edit & Retry
          </button>
          <button
            onClick={handleStart}
            className="btn-glow flex-1 py-3 rounded-xl font-bold text-sm text-white"
          >
            Next Brief →
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-24">
      <div className="animate-slide-up">
        <h1 className="text-3xl font-black tracking-tight text-white">AI Sparring Partner</h1>
        <p className="text-white/40 text-sm mt-1">Simulate real client briefs. Build instincts that matter.</p>
      </div>

      {startSparring.isPending && (
        <div className="flex flex-col items-center justify-center py-24 gap-4 animate-bounce-in">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)" }}>
              ⚔
            </div>
            <Loader2 className="absolute -bottom-1 -right-1 w-5 h-5 text-orange-400 animate-spin" />
          </div>
          <p className="text-white/40 font-semibold text-sm animate-pulse">Contacting client...</p>
        </div>
      )}
      {!startSparring.data && !startSparring.isPending && renderSetup()}
      {startSparring.data && !startSparring.isPending && renderEditor()}
    </div>
  );
}
