import { useEffect, useState } from "react";
import { useGetCurriculum } from "@workspace/api-client-react";
import { Link } from "wouter";
import { CheckCircle2, Play, Star, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Learn() {
  const { data: curriculum, isLoading } = useGetCurriculum();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto py-8 space-y-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="glass-card rounded-2xl h-40 animate-shimmer" />
        ))}
      </div>
    );
  }

  if (!curriculum) return null;

  return (
    <div className="max-w-2xl mx-auto py-8 pb-32">
      {/* Header */}
      <div className="text-center mb-12 animate-slide-up">
        <div className="inline-flex items-center gap-2 mb-3 text-[11px] font-black uppercase tracking-widest text-orange-400/70 border border-orange-500/20 rounded-full px-3 py-1"
          style={{ background: "rgba(249,115,22,0.08)" }}>
          🎯 Your Learning Path
        </div>
        <h1 className="text-4xl font-black font-mono tracking-tighter text-white">The Path</h1>
        <p className="text-white/40 mt-2 text-sm">Master copywriting one lesson at a time.</p>
      </div>

      <div className="space-y-16">
        {curriculum.map((section, sIdx) => (
          <div key={section.id} className="space-y-8 relative animate-slide-up" style={{ animationDelay: `${sIdx * 0.06}s` }}>
            {/* Section header */}
            <div
              className="sticky top-0 z-10 py-4 px-4 rounded-2xl"
              style={{
                background: "rgba(10,12,18,0.9)",
                backdropFilter: "blur(16px)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black text-white"
                  style={{ background: "linear-gradient(135deg, #ff8c42, #f97316)", boxShadow: "0 2px 10px rgba(249,115,22,0.4)" }}
                >
                  {sIdx + 1}
                </div>
                <div>
                  <h2 className="font-black text-white text-lg leading-tight">{section.title}</h2>
                  <p className="text-white/35 text-xs mt-0.5">{section.description}</p>
                </div>
              </div>
            </div>

            <div className="space-y-10 px-2">
              {section.units.map((unit, uIdx) => (
                <div key={unit.id} className="space-y-6">
                  {/* Unit label */}
                  <div
                    className="rounded-xl px-4 py-3"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px dashed rgba(255,255,255,0.1)",
                    }}
                  >
                    <h3 className="font-bold text-sm text-white/60">
                      Unit {uIdx + 1}: {unit.title}
                    </h3>
                    <p className="text-xs text-white/30 mt-0.5">{unit.description}</p>
                  </div>

                  {/* Lesson nodes */}
                  <div className="flex flex-col items-center gap-5 relative">
                    {/* Path line */}
                    <div
                      className="absolute top-0 bottom-0 w-1 -z-10 left-1/2 -translate-x-1/2 rounded-full"
                      style={{ background: "linear-gradient(180deg, rgba(249,115,22,0.3), rgba(249,115,22,0.05))" }}
                    />

                    {unit.lessons.map((lesson, lIdx) => {
                      const zigOffset = lIdx % 4 === 0 ? 0 : lIdx % 4 === 1 ? 56 : lIdx % 4 === 2 ? 0 : -56;
                      const isCompleted = lesson.isCompleted;

                      return (
                        <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                          <div
                            className="relative group cursor-pointer"
                            style={{ transform: `translateX(${zigOffset}px)` }}
                          >
                            {/* Node */}
                            <div
                              className={cn(
                                "w-20 h-20 rounded-full flex items-center justify-center relative transition-all duration-300",
                                "hover:scale-110 active:scale-95",
                                isCompleted
                                  ? "shadow-lg"
                                  : "hover:shadow-lg"
                              )}
                              style={
                                isCompleted
                                  ? {
                                      background: "linear-gradient(135deg, #ff8c42, #f97316)",
                                      boxShadow: "0 6px 24px rgba(249,115,22,0.45)",
                                      border: "3px solid rgba(255,255,255,0.15)",
                                    }
                                  : {
                                      background: "rgba(255,255,255,0.06)",
                                      border: "3px solid rgba(255,255,255,0.1)",
                                    }
                              }
                            >
                              {/* Inner glow on hover */}
                              {!isCompleted && (
                                <div
                                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                  style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.2), rgba(249,115,22,0.08))" }}
                                />
                              )}

                              {isCompleted ? (
                                <CheckCircle2 className="w-9 h-9 text-white" />
                              ) : (
                                <Play
                                  className="w-8 h-8 ml-1 transition-transform group-hover:scale-110"
                                  style={{ color: "rgba(255,255,255,0.5)" }}
                                />
                              )}

                              {/* XP badge */}
                              {!isCompleted && (
                                <div
                                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 whitespace-nowrap"
                                  style={{
                                    background: "rgba(10,12,18,0.95)",
                                    border: "1px solid rgba(249,115,22,0.3)",
                                    color: "#fb923c",
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
                                  }}
                                >
                                  <Star className="w-2.5 h-2.5 fill-current" />
                                  {lesson.xpReward}
                                </div>
                              )}

                              {/* Completed check glow */}
                              {isCompleted && (
                                <div
                                  className="absolute inset-0 rounded-full animate-pulse-glow"
                                />
                              )}
                            </div>

                            {/* Hover tooltip */}
                            <div className="absolute top-1/2 -translate-y-1/2 left-full ml-4 w-52 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none translate-x-1 group-hover:translate-x-0">
                              <div
                                className="rounded-xl p-3 text-sm"
                                style={{
                                  background: "rgba(15,17,25,0.97)",
                                  border: "1px solid rgba(255,255,255,0.1)",
                                  boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
                                }}
                              >
                                <div className="font-bold text-white text-xs">{lesson.title}</div>
                                <div className="mt-2 flex items-center gap-1.5">
                                  {isCompleted ? (
                                    <span className="text-[10px] text-green-400 font-bold">✓ Completed</span>
                                  ) : (
                                    <span
                                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                      style={{ background: "rgba(249,115,22,0.15)", color: "#fb923c" }}
                                    >
                                      Start →
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
