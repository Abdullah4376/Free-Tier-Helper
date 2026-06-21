import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import {
  useGetLesson,
  getGetLessonQueryKey,
  getGetCurriculumQueryKey,
  getGetDashboardSummaryQueryKey,
  useCompleteLesson,
  useSubmitQuiz,
  useRequestFeedback,
  useCreatePortfolioItem
} from "@workspace/api-client-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft, CheckCircle2, PlayCircle, BookOpen, PenTool,
  Sparkles, Save, Trophy, AlertTriangle, Star
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: string }).message;
    if (message) return message;
  }
  return fallback;
}

function toEmbedUrl(url: string): string {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") && u.searchParams.has("list") && !u.searchParams.has("v")) {
      return `https://www.youtube.com/embed/videoseries?list=${u.searchParams.get("list")}`;
    }
    if (u.hostname.includes("youtube.com") && u.searchParams.has("v")) {
      const v = u.searchParams.get("v");
      const t = u.searchParams.get("t");
      return `https://www.youtube.com/embed/${v}${t ? `?start=${t}` : ""}`;
    }
    if (u.hostname === "youtu.be") {
      return `https://www.youtube.com/embed${u.pathname}`;
    }
    return url;
  } catch { return url; }
}

type Tab = "learn" | "quiz" | "practice";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "learn", label: "Learn", icon: <PlayCircle className="w-3.5 h-3.5" /> },
  { id: "quiz", label: "Quiz", icon: <BookOpen className="w-3.5 h-3.5" /> },
  { id: "practice", label: "Practice", icon: <PenTool className="w-3.5 h-3.5" /> },
];

function GlassCard({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`glass-card rounded-2xl ${className}`} style={style}>
      {children}
    </div>
  );
}

function XpCelebration({ xp, levelUp }: { xp: number; levelUp: boolean }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      <div
        className="text-center animate-bounce-in"
        style={{ animation: "bounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1) both" }}
      >
        <div
          className="text-7xl font-black mb-2"
          style={{
            background: "linear-gradient(135deg, #ff8c42, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          +{xp} XP!
        </div>
        {levelUp && (
          <div
            className="text-2xl font-black text-white mt-2"
            style={{ textShadow: "0 0 30px rgba(249,115,22,0.8)" }}
          >
            🎉 LEVEL UP!
          </div>
        )}
      </div>
    </div>
  );
}

export default function LessonDetail() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: lesson, isLoading } = useGetLesson(id, {
    query: { enabled: !!id, queryKey: getGetLessonQueryKey(id) }
  });

  const completeLesson = useCompleteLesson();
  const submitQuiz = useSubmitQuiz();
  const requestFeedback = useRequestFeedback();
  const createPortfolioItem = useCreatePortfolioItem();

  const [activeTab, setActiveTab] = useState<Tab>("learn");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<any>(null);
  const [copyText, setCopyText] = useState("");
  const [feedbackResult, setFeedbackResult] = useState<any>(null);
  const [completed, setCompleted] = useState(false);
  const [celebration, setCelebration] = useState<{ xp: number; levelUp: boolean } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t); }, []);
  useEffect(() => { if (lesson?.isCompleted) setCompleted(true); }, [lesson]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="glass-card rounded-2xl h-12 w-64 animate-shimmer" />
        <div className="glass-card rounded-2xl h-[420px] animate-shimmer" />
      </div>
    );
  }

  if (!lesson) return (
    <div className="text-center py-24 text-white/40">Lesson not found.</div>
  );

  const handleQuizSubmit = () => {
    if (Object.keys(quizAnswers).length < lesson.quizQuestions.length) {
      toast({ title: "Answer all questions first", variant: "destructive" });
      return;
    }
    const answersArray = lesson.quizQuestions.map((q: any) => quizAnswers[q.id]);
    submitQuiz.mutate({ id: lesson.id, data: { answers: answersArray } }, {
      onSuccess: (res) => {
        setQuizResult(res);
        if (res.passed) {
          toast({ title: "✓ Quiz passed! On to practice." });
          setTimeout(() => setActiveTab("practice"), 800);
        }
      }
    });
  };

  const handleGetFeedback = () => {
    if (!copyText.trim()) return;
    requestFeedback.mutate({
      data: { copy: copyText, lessonId: lesson.id, promptContext: lesson.practicePrompt }
    }, {
      onSuccess: (res) => {
        setFeedbackResult(res);
        toast({ title: "Feedback ready!" });
      },
      onError: (err) => toast({
        title: "AI feedback failed",
        description: getErrorMessage(err, "Check that GROQ_API_KEY is configured."),
        variant: "destructive",
      }),
    });
  };

  const handleComplete = () => {
    completeLesson.mutate({
      id: lesson.id,
      data: {
        writtenCopy: copyText,
        wordCount: copyText.split(/\s+/).filter(w => w.length > 0).length,
        quizScore: quizResult?.percentage || 0
      }
    }, {
      onSuccess: (res) => {
        setCompleted(true);
        queryClient.invalidateQueries({ queryKey: getGetLessonQueryKey(id) });
        queryClient.invalidateQueries({ queryKey: getGetCurriculumQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetDashboardSummaryQueryKey() });
        setCelebration({ xp: res.xpAwarded, levelUp: !!res.leveledUp });
        setTimeout(() => setCelebration(null), 2500);
      }
    });
  };

  const handleSaveToPortfolio = () => {
    createPortfolioItem.mutate({
      data: {
        title: `${lesson.title} Practice`,
        category: "Lesson Practice",
        afterCopy: copyText,
        lessonId: lesson.id,
        overallScore: feedbackResult?.overallScore || null,
        tags: lesson.skillTags
      }
    }, {
      onSuccess: () => {
        toast({ title: "Saved to portfolio!" });
        setLocation("/portfolio");
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-32 animate-slide-up">
      {celebration && <XpCelebration xp={celebration.xp} levelUp={celebration.levelUp} />}

      {/* Back + Title */}
      <div className="flex items-start gap-4">
        <button
          onClick={() => setLocation("/learn")}
          className="mt-1 p-2 rounded-xl text-white/30 hover:text-white hover:bg-white/6 transition-all shrink-0"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-black tracking-tight text-white">{lesson.title}</h1>
            {completed && (
              <span
                className="text-[11px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 animate-pop-in"
                style={{ background: "rgba(34,197,94,0.15)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.25)" }}
              >
                <CheckCircle2 className="w-3 h-3" /> Completed
              </span>
            )}
          </div>
          <p className="text-white/40 text-sm mt-0.5">{lesson.description}</p>
        </div>
      </div>

      {/* Tab bar */}
      <div
        className="flex gap-1 p-1 rounded-2xl"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const isDisabled = tab.id === "quiz" && (!lesson.quizQuestions || lesson.quizQuestions.length === 0);
          return (
            <button
              key={tab.id}
              onClick={() => !isDisabled && setActiveTab(tab.id)}
              disabled={isDisabled}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
              style={
                isActive
                  ? {
                      background: "linear-gradient(135deg, rgba(249,115,22,0.2), rgba(249,115,22,0.1))",
                      color: "white",
                      border: "1px solid rgba(249,115,22,0.25)",
                      boxShadow: "0 2px 12px rgba(249,115,22,0.15)",
                    }
                  : isDisabled
                  ? { color: "rgba(255,255,255,0.15)", cursor: "not-allowed" }
                  : { color: "rgba(255,255,255,0.35)" }
              }
            >
              <span style={{ color: isActive ? "#fb923c" : "inherit" }}>{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* LEARN TAB */}
      {activeTab === "learn" && (
        <div className="space-y-5 animate-slide-up">
          {lesson.videoUrls && lesson.videoUrls.length > 0 && (
            <GlassCard className="overflow-hidden" style={{ border: "1px solid rgba(249,115,22,0.15)" }}>
              <div className="aspect-video bg-black">
                <iframe
                  src={toEmbedUrl(lesson.videoUrls[0])}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </GlassCard>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlassCard className="p-5">
              <h3 className="font-black text-white text-sm mb-4 flex items-center gap-2">
                <span className="text-orange-400">◉</span> Key Concepts
              </h3>
              <ul className="space-y-3">
                {lesson.keyConcepts?.map((concept: string, i: number) => (
                  <li key={i} className="flex gap-3 text-sm animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                    <span
                      className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black"
                      style={{ background: "rgba(249,115,22,0.15)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.2)" }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-white/65 leading-relaxed">{concept}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-5">
              <h3 className="font-black text-white text-sm mb-4 flex items-center gap-2">
                <span className="text-purple-400">◈</span> Frameworks
              </h3>
              <ul className="space-y-2">
                {lesson.frameworks?.map((fw: string, i: number) => (
                  <li key={i} className="animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                    <span
                      className="text-[11px] font-mono font-bold px-3 py-1.5 rounded-lg inline-block"
                      style={{ background: "rgba(168,85,247,0.1)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.2)" }}
                    >
                      {fw}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setActiveTab("quiz")}
              className="btn-glow font-bold text-white px-6 py-2.5 rounded-xl text-sm flex items-center gap-2"
            >
              Continue to Quiz <span className="opacity-80">→</span>
            </button>
          </div>
        </div>
      )}

      {/* QUIZ TAB */}
      {activeTab === "quiz" && (
        <div className="space-y-5 animate-slide-up">
          <GlassCard className="p-6">
            <div className="mb-6">
              <h2 className="font-black text-white">Knowledge Check</h2>
              <p className="text-white/35 text-xs mt-1">Verify your understanding before practicing.</p>
            </div>

            <div className="space-y-8">
              {lesson.quizQuestions?.map((q: any, qIdx: number) => (
                <div key={q.id} className="space-y-4 animate-slide-up" style={{ animationDelay: `${qIdx * 0.05}s` }}>
                  <h4 className="font-black text-white text-sm">{qIdx + 1}. {q.question}</h4>
                  <RadioGroup
                    value={quizAnswers[q.id]?.toString()}
                    onValueChange={(val) => setQuizAnswers(prev => ({ ...prev, [q.id]: parseInt(val) }))}
                    disabled={!!quizResult}
                    className="space-y-2"
                  >
                    {q.options.map((opt: string, oIdx: number) => {
                      const isCorrect = quizResult?.correctAnswers[qIdx] === oIdx;
                      const isSelected = quizAnswers[q.id] === oIdx;
                      const isWrong = !!quizResult && isSelected && !isCorrect;

                      return (
                        <div
                          key={oIdx}
                          className="flex items-center gap-3 p-3.5 rounded-xl transition-all cursor-pointer"
                          style={{
                            background: isCorrect ? "rgba(34,197,94,0.1)" : isWrong ? "rgba(239,68,68,0.1)" : "rgba(255,255,255,0.04)",
                            border: isCorrect ? "1px solid rgba(34,197,94,0.3)" : isWrong ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(255,255,255,0.07)",
                          }}
                        >
                          <RadioGroupItem value={oIdx.toString()} id={`q${q.id}-o${oIdx}`} className="border-white/20 text-orange-400" />
                          <Label htmlFor={`q${q.id}-o${oIdx}`} className="flex-1 cursor-pointer text-sm font-medium text-white/75">
                            {opt}
                          </Label>
                          {isCorrect && <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0 animate-pop-in" />}
                          {isWrong && <AlertTriangle className="h-4 w-4 text-red-400 shrink-0" />}
                        </div>
                      );
                    })}
                  </RadioGroup>

                  {quizResult?.explanations[qIdx] && (
                    <div
                      className="rounded-xl p-3 text-xs leading-relaxed animate-slide-up"
                      style={{ background: "rgba(249,115,22,0.07)", border: "1px solid rgba(249,115,22,0.15)" }}
                    >
                      <span className="font-black text-orange-400">Explanation: </span>
                      <span className="text-white/55">{quizResult.explanations[qIdx]}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              {!quizResult ? (
                <button
                  onClick={handleQuizSubmit}
                  disabled={submitQuiz.isPending}
                  className="btn-glow w-full font-black text-white py-3 rounded-xl text-sm disabled:opacity-40"
                >
                  {submitQuiz.isPending ? "Checking..." : "Submit Answers"}
                </button>
              ) : (
                <button
                  onClick={() => setActiveTab("practice")}
                  className="btn-glow w-full font-black text-white py-3 rounded-xl text-sm"
                  style={!quizResult.passed ? { background: "rgba(255,255,255,0.08)", boxShadow: "none" } : {}}
                >
                  {quizResult.passed ? "→ Proceed to Practice" : "Try Again Later"}
                </button>
              )}
            </div>
          </GlassCard>
        </div>
      )}

      {/* PRACTICE TAB */}
      {activeTab === "practice" && (
        <div className="space-y-5 animate-slide-up">
          {/* Prompt */}
          <GlassCard className="p-5" style={{ border: "1px solid rgba(249,115,22,0.18)" }}>
            <div className="flex items-center gap-2 mb-3">
              <PenTool className="h-4 w-4 text-orange-400" />
              <h3 className="font-black text-white text-sm">Practice Prompt</h3>
            </div>
            <p className="text-white/60 text-sm leading-relaxed whitespace-pre-wrap">{lesson.practicePrompt}</p>
          </GlassCard>

          {/* Editor */}
          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-black text-white text-sm">Your Copy</h3>
              <span className="text-[11px] text-white/30 font-medium">
                {copyText.split(/\s+/).filter(w => w.length > 0).length} words
              </span>
            </div>
            <Textarea
              className="min-h-[280px] font-mono text-sm resize-y bg-transparent border-white/10 text-white placeholder:text-white/20 focus-visible:border-orange-500/40 focus-visible:ring-0 rounded-xl"
              placeholder="Write your copy here..."
              value={copyText}
              onChange={e => setCopyText(e.target.value)}
              disabled={completed}
            />

            {!completed ? (
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handleGetFeedback}
                  disabled={requestFeedback.isPending || !copyText.trim()}
                  className="flex-1 flex items-center justify-center gap-2 font-bold text-sm py-3 rounded-xl transition-all disabled:opacity-40"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
                >
                  {requestFeedback.isPending ? (
                    <span className="animate-pulse">Analysing...</span>
                  ) : (
                    <><Sparkles className="w-4 h-4" /> Get AI Critique</>
                  )}
                </button>
                <button
                  onClick={handleComplete}
                  disabled={completeLesson.isPending || !copyText.trim()}
                  className="btn-glow flex-1 flex items-center justify-center gap-2 font-black text-white text-sm py-3 rounded-xl disabled:opacity-40"
                >
                  <Trophy className="w-4 h-4" />
                  {completeLesson.isPending ? "Saving..." : "Complete Lesson"}
                </button>
              </div>
            ) : (
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handleSaveToPortfolio}
                  className="flex-1 flex items-center justify-center gap-2 font-bold text-sm py-3 rounded-xl"
                  style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.25)", color: "#4ade80" }}
                >
                  <Save className="w-4 h-4" /> Save to Portfolio
                </button>
                <button
                  onClick={() => setLocation("/learn")}
                  className="flex-1 font-bold text-sm py-3 rounded-xl transition-all"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
                >
                  Back to Curriculum
                </button>
              </div>
            )}
          </GlassCard>

          {/* AI Feedback result */}
          {feedbackResult && (
            <div className="space-y-4 animate-bounce-in">
              <GlassCard className="p-5 relative overflow-hidden" style={{ border: "1px solid rgba(249,115,22,0.18)" }}>
                <div className="absolute inset-0 opacity-30"
                  style={{ background: "radial-gradient(ellipse at top right, rgba(249,115,22,0.2), transparent 60%)" }} />
                <div className="relative flex items-center justify-between mb-3">
                  <h3 className="font-black text-white text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-orange-400" /> AI Feedback
                  </h3>
                  <span
                    className="text-2xl font-black"
                    style={{ color: feedbackResult.overallScore >= 80 ? "#22c55e" : feedbackResult.overallScore >= 60 ? "#f59e0b" : "#f97316" }}
                  >
                    {feedbackResult.overallScore}/100
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden relative" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${feedbackResult.overallScore}%`,
                      background: feedbackResult.overallScore >= 80 ? "linear-gradient(90deg, #16a34a, #22c55e)"
                        : feedbackResult.overallScore >= 60 ? "linear-gradient(90deg, #d97706, #f59e0b)"
                        : "linear-gradient(90deg, #ea580c, #f97316)",
                      boxShadow: "0 0 12px rgba(249,115,22,0.5)",
                      transition: "width 1s cubic-bezier(0.34,1.56,0.64,1)",
                    }}
                  />
                </div>
              </GlassCard>

              <div className="grid grid-cols-2 gap-4">
                <GlassCard className="p-4" style={{ borderColor: "rgba(34,197,94,0.15)" }}>
                  <h4 className="text-xs font-black text-green-400 mb-2">✓ Strengths</h4>
                  <ul className="space-y-1.5">
                    {feedbackResult.strengths.map((s: string, i: number) => (
                      <li key={i} className="text-xs text-white/55 flex gap-1.5">
                        <span className="text-green-400 shrink-0">+</span>{s}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
                <GlassCard className="p-4" style={{ borderColor: "rgba(239,68,68,0.15)" }}>
                  <h4 className="text-xs font-black text-red-400 mb-2">✗ To Improve</h4>
                  <ul className="space-y-1.5">
                    {feedbackResult.weaknesses.map((w: string, i: number) => (
                      <li key={i} className="text-xs text-white/55 flex gap-1.5">
                        <span className="text-red-400 shrink-0">−</span>{w}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>

              <GlassCard className="p-5">
                <h4 className="font-black text-white text-sm mb-4">Specific Notes</h4>
                <div className="space-y-4">
                  {feedbackResult.specificFeedback.map((fb: any, i: number) => (
                    <div key={i} className="space-y-2 pb-4 last:pb-0" style={{ borderBottom: i < feedbackResult.specificFeedback.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                      <span
                        className="text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-lg inline-block"
                        style={{ background: "rgba(249,115,22,0.1)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.15)" }}
                      >
                        {fb.aspect}
                      </span>
                      <p className="text-xs text-white/55 leading-relaxed">{fb.comment}</p>
                      <div className="rounded-xl p-3 text-xs" style={{ background: "rgba(249,115,22,0.07)", border: "1px solid rgba(249,115,22,0.15)" }}>
                        <span className="font-black text-orange-400 block mb-1">Try: </span>
                        <span className="text-white/55">{fb.improvement}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
