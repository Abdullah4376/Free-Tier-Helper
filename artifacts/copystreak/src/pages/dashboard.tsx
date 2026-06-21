import { useEffect, useState } from "react";
import { useGetDashboardSummary, useGetActivityHistory } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Flame, Trophy, Target, FileText, ArrowRight, Zap, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

function AnimatedNumber({ target, duration = 1000 }: { target: number; duration?: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const steps = duration / 16;
    const step = target / steps;
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return <>{val.toLocaleString()}</>;
}

function XPPopup({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div
      className="absolute -top-8 left-1/2 -translate-x-1/2 text-orange-400 font-black text-sm pointer-events-none"
      style={{ animation: "xpPop 1s ease forwards" }}
    >
      +XP!
    </div>
  );
}

export default function Dashboard() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: history, isLoading: isLoadingHistory } = useGetActivityHistory({ days: 7 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  if (isLoadingSummary || isLoadingHistory) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="glass-card rounded-2xl h-32 animate-shimmer" />
        ))}
      </div>
    );
  }

  if (!summary) return null;

  const xpProgress = (summary.totalXp / (summary.totalXp + summary.xpToNextLevel)) * 100;

  const statCards = [
    {
      label: "Current Streak",
      value: summary.currentStreak,
      suffix: " days",
      sub: `Longest: ${summary.longestStreak} days`,
      icon: "🔥",
      glow: "rgba(249,115,22,0.25)",
      isFlame: true,
    },
    {
      label: `Level ${summary.level}`,
      value: null,
      valueTxt: summary.levelName,
      sub: `${summary.xpToNextLevel} XP to next`,
      icon: "⚡",
      glow: "rgba(234,179,8,0.2)",
      xp: xpProgress,
    },
    {
      label: "Words Written",
      value: summary.totalWordsWritten,
      suffix: "",
      sub: `Across ${summary.totalLessonsCompleted} lessons`,
      icon: "✍️",
      glow: "rgba(59,130,246,0.18)",
    },
    {
      label: "Portfolio",
      value: summary.portfolioCount,
      suffix: " pieces",
      sub: "View all →",
      href: "/portfolio",
      icon: "📁",
      glow: "rgba(34,197,94,0.18)",
    },
  ];

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-slide-up"
        style={{ animationDelay: "0.05s" }}
      >
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white">
            Good work, writer. 👋
          </h1>
          <p className="text-white/40 text-sm mt-1">
            You're on a <span className="text-orange-400 font-bold">{summary.currentStreak}-day streak</span>. Don't break it.
          </p>
        </div>

        {summary.nextLesson && (
          <Link href={`/lesson/${summary.nextLesson.id}`}>
            <button className="btn-glow flex items-center gap-2.5 font-bold px-5 py-3 rounded-xl text-white text-sm animate-bounce-in stagger-2">
              <Zap className="h-4 w-4" strokeWidth={2.5} />
              Continue: {summary.nextLesson.title}
              <ArrowRight className="h-4 w-4 opacity-80" />
            </button>
          </Link>
        )}
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <div
            key={card.label}
            className={`glass-card rounded-2xl p-5 relative overflow-hidden cursor-default group transition-all duration-300 hover:-translate-y-0.5 animate-bounce-in stagger-${i + 1}`}
            style={{ animationDelay: `${0.1 + i * 0.07}s` }}
          >
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `radial-gradient(ellipse at top left, ${card.glow} 0%, transparent 65%)` }}
            />
            <div className="flex justify-between items-start mb-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white/30">
                {card.label}
              </span>
              <span className="text-lg leading-none select-none">{card.icon}</span>
            </div>

            {card.value !== null && card.value !== undefined ? (
              <div className="text-2xl font-black text-white leading-tight">
                {mounted ? <AnimatedNumber target={card.value} /> : 0}
                {card.suffix}
              </div>
            ) : (
              <div className="text-lg font-black text-white leading-tight">{card.valueTxt}</div>
            )}

            {card.xp !== undefined && (
              <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: mounted ? `${card.xp}%` : "0%",
                    background: "linear-gradient(90deg, #f97316, #fbbf24)",
                    boxShadow: "0 0 8px rgba(249,115,22,0.6)",
                    transition: "width 1.2s cubic-bezier(0.34,1.56,0.64,1) 0.4s",
                  }}
                />
              </div>
            )}

            {card.href ? (
              <Link href={card.href}>
                <div className="text-xs text-orange-400 font-semibold mt-1.5 hover:text-orange-300 transition-colors cursor-pointer">
                  {card.sub}
                </div>
              </Link>
            ) : (
              <div className="text-xs text-white/30 mt-1.5 font-medium">{card.sub}</div>
            )}
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Activity bar */}
        <div
          className="lg:col-span-3 glass-card rounded-2xl p-6 animate-slide-up"
          style={{ animationDelay: "0.35s" }}
        >
          <div className="flex justify-between items-start mb-5">
            <div>
              <h3 className="font-black text-white text-sm">Writing Activity</h3>
              <p className="text-[11px] text-white/30 mt-0.5">Words written · last 7 days</p>
            </div>
            <div
              className="flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full"
              style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", color: "#fb923c" }}
            >
              <TrendingUp className="h-3 w-3" />
              This week
            </div>
          </div>
          {history && history.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={history} barCategoryGap="30%">
                <XAxis
                  dataKey="date"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "rgba(255,255,255,0.25)", fontWeight: 600 }}
                  tickFormatter={(v) => new Date(v).toLocaleDateString(undefined, { weekday: "short" })}
                />
                <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.2)" }} />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.04)", radius: 8 }}
                  contentStyle={{
                    background: "rgba(20,23,32,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                    color: "white",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="wordsWritten" fill="url(#barGrad)" radius={[6, 6, 0, 0]}>
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff8c42" />
                      <stop offset="100%" stopColor="#f97316" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-44 flex items-center justify-center text-white/25 text-sm">
              No activity yet — complete a lesson to see your chart!
            </div>
          )}
        </div>

        {/* Skill radar */}
        <div
          className="lg:col-span-2 glass-card rounded-2xl p-6 animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="mb-4">
            <h3 className="font-black text-white text-sm">Skill Weaknesses</h3>
            <p className="text-[11px] text-white/30 mt-0.5">Focus your next session here</p>
          </div>
          {summary.weakestSkills && summary.weakestSkills.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={summary.weakestSkills}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="skillName" fontSize={10} tick={{ fill: "rgba(255,255,255,0.4)", fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                <Radar
                  name="Mastery"
                  dataKey="masteryLevel"
                  stroke="#f97316"
                  strokeWidth={2}
                  fill="#f97316"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-44 flex items-center justify-center text-white/25 text-sm text-center px-4">
              Complete a few lessons to map your skills
            </div>
          )}
        </div>
      </div>

      {/* Next lesson + Sparring CTAs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {summary.nextLesson && (
          <Link href={`/lesson/${summary.nextLesson.id}`}>
            <div
              className="rounded-2xl p-5 relative overflow-hidden cursor-pointer group hover:-translate-y-0.5 transition-all duration-200 animate-slide-up"
              style={{
                background: "linear-gradient(135deg, rgba(249,115,22,0.18) 0%, rgba(249,115,22,0.07) 100%)",
                border: "1px solid rgba(249,115,22,0.22)",
                animationDelay: "0.45s",
              }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.26) 0%, rgba(249,115,22,0.1) 100%)" }} />
              <div className="relative">
                <div className="text-[10px] font-black text-orange-400/70 uppercase tracking-widest mb-2">
                  Up Next
                </div>
                <h3 className="font-black text-white text-lg leading-tight">{summary.nextLesson.title}</h3>
                <div className="flex items-center gap-2 mt-3">
                  <span
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(249,115,22,0.2)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.2)" }}
                  >
                    +{summary.nextLesson.xpReward} XP
                  </span>
                  <span
                    className="ml-auto font-black text-white text-xs px-4 py-2 rounded-xl"
                    style={{ background: "linear-gradient(135deg, #ff8c42, #f97316)", boxShadow: "0 2px 12px rgba(249,115,22,0.4)" }}
                  >
                    Start →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        <Link href="/sparring">
          <div
            className="glass-card rounded-2xl p-5 flex items-center gap-4 cursor-pointer group hover:-translate-y-0.5 transition-all duration-200 animate-slide-up"
            style={{ animationDelay: "0.5s" }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(168,85,247,0.08))",
                border: "1px solid rgba(168,85,247,0.2)",
              }}
            >
              <span className="text-2xl">⚔</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-black text-white text-sm">Sparring Mode</div>
              <div className="text-xs text-white/30 mt-0.5 leading-relaxed">
                Write against a live client brief under time pressure.
              </div>
            </div>
            <div
              className="text-xs font-bold text-purple-400 border border-purple-500/20 px-3 py-1.5 rounded-xl group-hover:border-purple-500/40 transition-colors shrink-0"
            >
              Spar →
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
