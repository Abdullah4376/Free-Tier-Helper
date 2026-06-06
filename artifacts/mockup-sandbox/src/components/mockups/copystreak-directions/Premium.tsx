import { useEffect, useState, useRef } from "react";
import "./group.css";

const NAV = [
  { label: "Dashboard", icon: "⊞", active: true },
  { label: "Learn", icon: "◎" },
  { label: "Sparring", icon: "⚔" },
  { label: "Portfolio", icon: "◫" },
  { label: "AI Feedback", icon: "✦" },
  { label: "Analytics", icon: "⟋" },
];

const activity = [40, 90, 60, 120, 200, 80, 150];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const maxBar = Math.max(...activity);

const skills = [
  { name: "Headlines", pct: 72, color: "#22c55e" },
  { name: "Email Copy", pct: 58, color: "#f59e0b" },
  { name: "Story Arcs", pct: 41, color: "#f97316" },
  { name: "CTA Writing", pct: 85, color: "#22c55e" },
  { name: "Research", pct: 63, color: "#f59e0b" },
];

function AnimatedNumber({ target, duration = 1200 }: { target: number; duration?: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return <>{val.toLocaleString()}</>;
}

function BarChart() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 200); return () => clearTimeout(t); }, []);
  return (
    <div className="flex items-end gap-2 h-32 px-1">
      {activity.map((v, i) => {
        const isTodayPeak = i === 4;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
            <div className="relative flex flex-col items-center justify-end h-24 w-full">
              {isTodayPeak && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full whitespace-nowrap shadow-lg shadow-orange-900/50 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  200 words
                </div>
              )}
              <div
                className="w-full rounded-t-lg relative overflow-hidden"
                style={{
                  height: animated ? `${(v / maxBar) * 100}%` : "0%",
                  transition: `height 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i * 60}ms`,
                  background: isTodayPeak
                    ? "linear-gradient(180deg, #ff8c42 0%, #f97316 100%)"
                    : "rgba(249,115,22,0.18)",
                  boxShadow: isTodayPeak ? "0 0 20px rgba(249,115,22,0.4)" : "none",
                }}
              >
                {isTodayPeak && (
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent" />
                )}
              </div>
            </div>
            <span className="text-[10px] text-white/25 font-medium">{days[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

function SkillBar({ name, pct, color, delay }: { name: string; pct: number; color: string; delay: number }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), delay); return () => clearTimeout(t); }, [delay]);
  return (
    <div className="space-y-1.5 group">
      <div className="flex justify-between items-center">
        <span className="text-xs text-white/50 font-semibold group-hover:text-white/80 transition-colors">{name}</span>
        <span className="text-xs font-black" style={{ color }}>{pct}%</span>
      </div>
      <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full relative"
          style={{
            width: animated ? `${pct}%` : "0%",
            transition: `width 1s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: `0 0 12px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

function StreakFlame() {
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setPulse(p => !p), 1400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative inline-flex items-center justify-center">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(249,115,22,0.4) 0%, transparent 70%)",
          transform: pulse ? "scale(1.3)" : "scale(1)",
          transition: "transform 0.7s ease-in-out",
        }}
      />
      <span className="relative text-4xl leading-none select-none" style={{ filter: pulse ? "drop-shadow(0 0 12px #f97316)" : "drop-shadow(0 0 4px #f97316)" }}>🔥</span>
    </div>
  );
}

export function Premium() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 100); return () => clearTimeout(t); }, []);

  return (
    <div
      className="flex h-screen overflow-hidden font-sans"
      style={{ background: "linear-gradient(135deg, #0a0c12 0%, #0f1117 60%, #12101a 100%)" }}
    >
      {/* Ambient glow blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-24 w-96 h-96 rounded-full opacity-8"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute bottom-20 right-24 w-72 h-72 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)", filter: "blur(40px)" }} />
      </div>

      {/* Sidebar */}
      <aside
        className="w-58 flex flex-col py-6 px-4 shrink-0 relative"
        style={{ background: "rgba(255,255,255,0.03)", borderRight: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(20px)" }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-3 px-2 mb-8"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? "none" : "translateY(-8px)", transition: "all 0.5s ease" }}
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #ff8c42, #f97316)", boxShadow: "0 4px 16px rgba(249,115,22,0.5)" }}>
              <span className="text-white font-black text-xs">CS</span>
            </div>
            <div className="absolute inset-0 rounded-xl" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.2), transparent)" }} />
          </div>
          <span className="font-black text-base tracking-tight text-white">CopyStreak</span>
        </div>

        {/* Streak pill */}
        <div
          className="mx-2 mb-6 rounded-2xl p-3.5 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(249,115,22,0.05))",
            border: "1px solid rgba(249,115,22,0.25)",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(-4px)",
            transition: "all 0.6s ease 0.1s",
          }}
        >
          <div className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(ellipse at top left, rgba(249,115,22,0.3) 0%, transparent 60%)" }} />
          <div className="flex items-center gap-3 relative">
            <StreakFlame />
            <div>
              <div className="font-black text-2xl leading-none" style={{ background: "linear-gradient(135deg, #ff8c42, #fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                <AnimatedNumber target={7} duration={800} />
              </div>
              <div className="text-[11px] text-orange-300/60 font-semibold mt-0.5">day streak</div>
            </div>
            <div className="ml-auto text-center">
              <div className="text-[10px] font-black text-orange-400/80 uppercase tracking-wide">Top 5%</div>
              <div className="text-[9px] text-white/25 mt-0.5">this week</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="space-y-0.5 flex-1">
          {NAV.map((item, i) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer relative overflow-hidden group"
              style={{
                background: item.active ? "linear-gradient(90deg, rgba(249,115,22,0.18), rgba(249,115,22,0.06))" : "transparent",
                border: item.active ? "1px solid rgba(249,115,22,0.2)" : "1px solid transparent",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "none" : "translateX(-8px)",
                transition: `all 0.4s ease ${0.2 + i * 0.05}s`,
              }}
            >
              {item.active && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-r-full bg-orange-500" style={{ boxShadow: "0 0 8px #f97316" }} />
              )}
              <span className="text-sm leading-none" style={{ color: item.active ? "#fb923c" : "rgba(255,255,255,0.3)" }}>{item.icon}</span>
              <span className="text-sm font-semibold" style={{ color: item.active ? "white" : "rgba(255,255,255,0.35)" }}>{item.label}</span>
              {item.active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-500" style={{ boxShadow: "0 0 6px #f97316" }} />
              )}
            </div>
          ))}
        </nav>

        {/* Level */}
        <div
          className="pt-4 mt-2 px-2 space-y-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)", opacity: mounted ? 1 : 0, transition: "opacity 0.6s ease 0.7s" }}
        >
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/25">Level 3</span>
            <span className="text-[10px] font-bold text-orange-400/60">62%</span>
          </div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="h-full rounded-full" style={{ width: "62%", background: "linear-gradient(90deg, #f97316, #fbbf24)", boxShadow: "0 0 10px rgba(249,115,22,0.6)", transition: "width 1.2s ease 0.8s" }} />
          </div>
          <div className="text-[10px] text-white/25 font-medium">Copy Craftsman · 380 XP to go</div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto p-7 space-y-5">
        {/* Header */}
        <div
          className="flex items-center justify-between"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? "none" : "translateY(-12px)", transition: "all 0.5s ease 0.15s" }}
        >
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">Good morning 👋</h1>
            <p className="text-white/35 text-sm mt-0.5">Friday, June 6 · You're on a 7-day streak. Don't break it.</p>
          </div>
          <button
            className="flex items-center gap-2.5 font-bold px-5 py-2.5 rounded-xl text-sm text-white relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #ff8c42, #f97316)", boxShadow: "0 4px 20px rgba(249,115,22,0.45), inset 0 1px 0 rgba(255,255,255,0.15)" }}
          >
            <span style={{ filter: "drop-shadow(0 0 4px rgba(255,255,255,0.4))" }}>⚡</span>
            Continue: AIDA Formula
            <span className="opacity-70 text-xs">→</span>
          </button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Current Streak", value: 7, suffix: " days", sub: "Longest: 12 days", icon: "🔥", glow: "rgba(249,115,22,0.25)", delay: 0.25 },
            { label: "Total XP", value: 2640, suffix: "", sub: "Level 3 · Copy Craftsman", icon: "⚡", glow: "rgba(234,179,8,0.2)", delay: 0.3 },
            { label: "Words Written", value: 4820, suffix: "", sub: "Across 14 lessons", icon: "✍️", glow: "rgba(59,130,246,0.2)", delay: 0.35 },
            { label: "Portfolio", value: 6, suffix: " pieces", sub: "View all →", icon: "📁", glow: "rgba(34,197,94,0.2)", delay: 0.4 },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-2xl p-5 relative overflow-hidden cursor-pointer group"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: `0 0 0 0 ${card.glow}`,
                opacity: mounted ? 1 : 0,
                transform: mounted ? "none" : "translateY(12px)",
                transition: `all 0.5s ease ${card.delay}s`,
              }}
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(ellipse at top left, ${card.glow} 0%, transparent 60%)` }} />
              <div className="flex justify-between items-start mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/30">{card.label}</span>
                <span className="text-lg leading-none">{card.icon}</span>
              </div>
              <div className="text-2xl font-black text-white leading-tight">
                <AnimatedNumber target={card.value} duration={1000} />{card.suffix}
              </div>
              <div className="text-xs text-white/30 mt-1.5 font-medium">{card.sub}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-5 gap-4">
          {/* Activity — wider */}
          <div
            className="col-span-3 rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "none" : "translateY(12px)",
              transition: "all 0.5s ease 0.45s",
            }}
          >
            <div className="absolute top-0 right-0 w-40 h-40 opacity-30"
              style={{ background: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)" }} />
            <div className="flex justify-between items-start mb-5 relative">
              <div>
                <h3 className="font-black text-white text-sm">Writing Activity</h3>
                <p className="text-[11px] text-white/30 mt-0.5">Words written · last 7 days</p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] bg-orange-500/10 border border-orange-500/20 text-orange-400 font-bold px-2.5 py-1 rounded-full">
                <span>↑</span> 67% vs last week
              </div>
            </div>
            <BarChart />
          </div>

          {/* Skills */}
          <div
            className="col-span-2 rounded-2xl p-6"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "none" : "translateY(12px)",
              transition: "all 0.5s ease 0.5s",
            }}
          >
            <div className="mb-5">
              <h3 className="font-black text-white text-sm">Skill Mastery</h3>
              <p className="text-[11px] text-white/30 mt-0.5">Focus on orange — those are weakest</p>
            </div>
            <div className="space-y-4">
              {skills.map((s, i) => (
                <SkillBar key={s.name} {...s} delay={600 + i * 100} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Next lesson */}
          <div
            className="rounded-2xl p-5 relative overflow-hidden cursor-pointer group"
            style={{
              background: "linear-gradient(135deg, rgba(249,115,22,0.15) 0%, rgba(249,115,22,0.05) 100%)",
              border: "1px solid rgba(249,115,22,0.2)",
              opacity: mounted ? 1 : 0,
              transition: "all 0.5s ease 0.55s",
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.22) 0%, rgba(249,115,22,0.08) 100%)" }} />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-black text-orange-400/70 uppercase tracking-widest">Up Next · Section 3</span>
              </div>
              <h3 className="font-black text-white text-lg leading-tight">The AIDA Formula</h3>
              <p className="text-sm text-white/40 mt-1">Attention → Interest → Desire → Action</p>
              <div className="flex items-center gap-2 mt-4">
                <span className="text-[11px] font-bold bg-orange-500/20 text-orange-400 px-2.5 py-1 rounded-full border border-orange-500/20">+50 XP</span>
                <span className="text-[11px] font-bold bg-white/5 text-white/40 px-2.5 py-1 rounded-full border border-white/8">~15 min</span>
                <button
                  className="ml-auto font-black text-white text-xs px-4 py-2 rounded-xl"
                  style={{ background: "linear-gradient(135deg, #ff8c42, #f97316)", boxShadow: "0 2px 12px rgba(249,115,22,0.4)" }}
                >
                  Start →
                </button>
              </div>
            </div>
          </div>

          {/* Sparring CTA */}
          <div
            className="rounded-2xl p-5 flex items-center gap-5 cursor-pointer group relative overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              opacity: mounted ? 1 : 0,
              transition: "all 0.5s ease 0.6s",
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "radial-gradient(ellipse at center left, rgba(168,85,247,0.08) 0%, transparent 60%)" }} />
            <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(168,85,247,0.08))", border: "1px solid rgba(168,85,247,0.2)" }}>
              <span className="text-2xl">⚔</span>
            </div>
            <div className="relative flex-1">
              <div className="font-black text-white text-sm">Sparring Mode</div>
              <div className="text-xs text-white/30 mt-0.5 leading-relaxed">Write against a real client brief under time pressure. Build instincts that matter.</div>
            </div>
            <button className="relative text-xs font-bold text-purple-400 border border-purple-500/20 px-3.5 py-2 rounded-xl hover:border-purple-500/40 transition-colors shrink-0">
              Spar now →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
