import { useState } from "react";
import { useRequestFeedback } from "@workspace/api-client-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, AlertTriangle, Lightbulb, Sparkles, Loader2 } from "lucide-react";

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: string }).message;
    if (message) return message;
  }
  return fallback;
}

export default function Feedback() {
  const [copy, setCopy] = useState("");
  const [context, setContext] = useState("");
  const [skills, setSkills] = useState("");
  const requestFeedback = useRequestFeedback();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!copy || !context) return;
    requestFeedback.mutate({
      data: {
        copy,
        promptContext: context,
        skillFocus: skills ? skills.split(",").map(s => s.trim()) : undefined
      }
    });
  };

  const result = requestFeedback.data;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-24">
      <div className="animate-slide-up">
        <h1 className="text-3xl font-black tracking-tight text-white">AI Feedback Lab</h1>
        <p className="text-white/40 text-sm mt-1">Paste your copy, set the context, get instant brutal critique.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input form */}
        <div
          className="glass-card rounded-2xl p-6 h-fit animate-slide-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.2)" }}
            >
              <Sparkles className="w-4 h-4 text-orange-400" />
            </div>
            <h2 className="font-black text-white">Submit Copy</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-white/35">Context & Goal</Label>
              <Input
                placeholder="e.g. Facebook ad selling running shoes to beginners"
                value={context}
                onChange={e => setContext(e.target.value)}
                required
                className="bg-transparent border-white/10 text-white placeholder:text-white/20 focus-visible:border-orange-500/40 focus-visible:ring-0 h-11 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-white/35">
                Skills to Focus On <span className="text-white/20 normal-case font-medium">(optional, comma separated)</span>
              </Label>
              <Input
                placeholder="e.g. Hook, Call to Action, Tone"
                value={skills}
                onChange={e => setSkills(e.target.value)}
                className="bg-transparent border-white/10 text-white placeholder:text-white/20 focus-visible:border-orange-500/40 focus-visible:ring-0 h-11 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-white/35">Your Copy</Label>
              <Textarea
                className="min-h-[220px] resize-y font-mono text-sm bg-transparent border-white/10 text-white placeholder:text-white/20 focus-visible:border-orange-500/40 focus-visible:ring-0 rounded-xl"
                placeholder="Paste your masterpiece here..."
                value={copy}
                onChange={e => setCopy(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={requestFeedback.isPending || !copy || !context}
              className="btn-glow w-full font-black text-white py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none"
            >
              {requestFeedback.isPending ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing your copy...</>
              ) : (
                <><Sparkles className="w-4 h-4" /> Get Brutal Critique</>
              )}
            </button>
          </form>
        </div>

        {/* Result panel */}
        <div className="space-y-5">
          {requestFeedback.isError && (
            <div
              className="glass-card rounded-2xl p-4 text-sm animate-bounce-in"
              style={{ border: "1px solid rgba(239,68,68,0.25)", color: "#f87171" }}
            >
              {getErrorMessage(requestFeedback.error, "Failed to get AI feedback. Make sure GROQ_API_KEY is set in your environment.")}
            </div>
          )}

          {requestFeedback.isPending && (
            <div
              className="glass-card rounded-2xl h-[500px] flex flex-col items-center justify-center gap-5 animate-bounce-in"
            >
              <div className="relative">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                  style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)" }}
                >
                  ✦
                </div>
                <Loader2 className="absolute -bottom-1 -right-1 w-6 h-6 text-orange-400 animate-spin" />
              </div>
              <div className="text-center">
                <p className="text-white/60 font-bold text-sm">Running it through the gauntlet...</p>
                <p className="text-white/25 text-xs mt-1">Analysing hook, structure, persuasion & CTA</p>
              </div>
            </div>
          )}

          {!requestFeedback.isPending && !result && (
            <div
              className="glass-card rounded-2xl h-[500px] flex flex-col items-center justify-center gap-4 animate-slide-up"
              style={{ animationDelay: "0.15s" }}
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px dashed rgba(255,255,255,0.1)" }}
              >
                ✦
              </div>
              <div className="text-center px-8">
                <h3 className="font-black text-white/40 text-lg">Awaiting Your Copy</h3>
                <p className="text-white/20 text-xs mt-1.5 leading-relaxed max-w-xs">
                  Fill in the form on the left and hit Get Brutal Critique to receive a detailed breakdown.
                </p>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-4 animate-bounce-in">
              {/* Score */}
              <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute inset-0 opacity-40"
                  style={{ background: "radial-gradient(ellipse at top right, rgba(249,115,22,0.2), transparent 60%)" }} />
                <div className="relative flex items-center justify-between mb-3">
                  <h3 className="font-black text-white text-sm">Overall Score</h3>
                  <span
                    className="text-3xl font-black"
                    style={{ color: result.overallScore >= 80 ? "#22c55e" : result.overallScore >= 60 ? "#f59e0b" : "#ef4444" }}
                  >
                    {result.overallScore}/100
                  </span>
                </div>
                <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${result.overallScore}%`,
                      background: result.overallScore >= 80 ? "linear-gradient(90deg, #16a34a, #22c55e)"
                        : result.overallScore >= 60 ? "linear-gradient(90deg, #d97706, #f59e0b)"
                        : "linear-gradient(90deg, #dc2626, #ef4444)",
                      boxShadow: `0 0 14px ${result.overallScore >= 80 ? "#22c55e" : result.overallScore >= 60 ? "#f59e0b" : "#ef4444"}66`,
                      transition: "width 1s cubic-bezier(0.34,1.56,0.64,1)",
                    }}
                  />
                </div>
              </div>

              {/* S+W */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card rounded-2xl p-4" style={{ borderColor: "rgba(34,197,94,0.15)" }}>
                  <h4 className="text-xs font-black text-green-400 flex items-center gap-1.5 mb-3">
                    <CheckCircle className="w-3.5 h-3.5" /> Strengths
                  </h4>
                  <ul className="space-y-1.5">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="flex gap-1.5 text-xs text-white/55">
                        <span className="text-green-400 shrink-0">•</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glass-card rounded-2xl p-4" style={{ borderColor: "rgba(239,68,68,0.15)" }}>
                  <h4 className="text-xs font-black text-red-400 flex items-center gap-1.5 mb-3">
                    <AlertTriangle className="w-3.5 h-3.5" /> Weaknesses
                  </h4>
                  <ul className="space-y-1.5">
                    {result.weaknesses.map((w, i) => (
                      <li key={i} className="flex gap-1.5 text-xs text-white/55">
                        <span className="text-red-400 shrink-0">•</span> {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Specific feedback */}
              <div className="glass-card rounded-2xl p-5">
                <h4 className="font-black text-white text-sm flex items-center gap-2 mb-5">
                  <Lightbulb className="w-4 h-4 text-yellow-400" /> Specific Notes
                </h4>
                <div className="space-y-5">
                  {result.specificFeedback.map((fb, i) => (
                    <div
                      key={i}
                      className="space-y-2 pb-5 last:pb-0"
                      style={{ borderBottom: i < result.specificFeedback.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}
                    >
                      <span
                        className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg inline-block"
                        style={{ background: "rgba(249,115,22,0.1)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.15)" }}
                      >
                        {fb.aspect}
                      </span>
                      <p className="text-xs text-white/55 leading-relaxed">{fb.comment}</p>
                      <div
                        className="rounded-xl p-3 text-xs leading-relaxed"
                        style={{ background: "rgba(249,115,22,0.07)", border: "1px solid rgba(249,115,22,0.15)" }}
                      >
                        <span className="font-black text-orange-400 block mb-1">How to fix it:</span>
                        <span className="text-white/55">{fb.improvement}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
