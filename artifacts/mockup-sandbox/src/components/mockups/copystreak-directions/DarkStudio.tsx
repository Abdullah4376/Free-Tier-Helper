import "./group.css";

const NAV = [
  { label: "Dashboard", icon: "▣", active: true },
  { label: "Learn", icon: "○" },
  { label: "Sparring", icon: "◇" },
  { label: "Portfolio", icon: "▱" },
  { label: "AI Feedback", icon: "✧" },
  { label: "Analytics", icon: "∿" },
];

const activity = [40, 90, 60, 120, 200, 80, 150];
const days = ["M", "T", "W", "T", "F", "S", "S"];
const maxBar = Math.max(...activity);

const skills = [
  { name: "Headlines", pct: 72, grade: "B" },
  { name: "Email Copy", pct: 58, grade: "C+" },
  { name: "Story Arcs", pct: 41, grade: "D+" },
  { name: "CTA Writing", pct: 85, grade: "A" },
];

export function DarkStudio() {
  return (
    <div className="flex h-screen bg-[#0F1117] font-sans text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 bg-[#141720] border-r border-white/5 flex flex-col py-6 px-4 shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
            <span className="text-white font-black text-xs">CS</span>
          </div>
          <span className="font-black text-base tracking-tight text-white">CopyStreak</span>
        </div>

        {/* Nav */}
        <nav className="space-y-0.5 flex-1">
          {NAV.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
                item.active
                  ? "bg-orange-500/15 text-orange-400 border border-orange-500/20"
                  : "text-white/40 hover:text-white/70 hover:bg-white/5"
              }`}
            >
              <span className="text-sm leading-none">{item.icon}</span>
              <span className="text-sm font-semibold">{item.label}</span>
              {item.active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-500" />}
            </div>
          ))}
        </nav>

        {/* Level */}
        <div className="border-t border-white/5 pt-4 mt-2 px-2 space-y-2">
          <div className="flex justify-between items-center text-xs text-white/40">
            <span className="font-semibold uppercase tracking-wider">Level 3</span>
            <span>62%</span>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 rounded-full" style={{ width: "62%" }} />
          </div>
          <div className="text-xs text-white/30 font-medium">Copy Craftsman · 380 XP to next</div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black tracking-tight">Dashboard</h1>
            <p className="text-white/40 text-sm mt-0.5">Friday, June 6, 2026</p>
          </div>
          <button className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm transition-colors shadow-lg shadow-orange-900/40">
            <span>⚡</span>
            Continue Learning
          </button>
        </div>

        {/* Streak hero */}
        <div className="bg-[#141720] border border-white/5 rounded-2xl p-6 mb-5 flex items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="text-5xl leading-none">🔥</div>
            <div>
              <div className="text-4xl font-black text-orange-500 leading-none">7</div>
              <div className="text-white/40 text-sm font-semibold mt-0.5">day streak</div>
            </div>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="flex gap-6">
            {[
              { label: "Total XP", value: "2,640" },
              { label: "Words Written", value: "4,820" },
              { label: "Portfolio", value: "6 pieces" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-xl font-black text-white">{s.value}</div>
                <div className="text-xs text-white/40 mt-0.5 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="ml-auto">
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl px-4 py-2 text-center">
              <div className="text-xs text-orange-400 font-bold uppercase tracking-wider">Next Lesson</div>
              <div className="text-sm font-black text-white mt-1">The AIDA Formula</div>
              <div className="text-xs text-white/40 mt-0.5">+50 XP · ~15 min</div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-5 mb-5">
          {/* Activity bar chart */}
          <div className="bg-[#141720] border border-white/5 rounded-2xl p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-black text-white">Activity</h3>
                <p className="text-xs text-white/30 mt-0.5">Words written · last 7 days</p>
              </div>
              <span className="text-xs bg-white/5 text-white/40 px-2.5 py-1 rounded-lg font-medium">200 peak</span>
            </div>
            <div className="flex items-end gap-2 h-28">
              {activity.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-md"
                    style={{
                      height: `${(v / maxBar) * 100}%`,
                      background: i === 4 ? "#f97316" : "rgba(249,115,22,0.2)",
                    }}
                  />
                  <span className="text-xs text-white/25 font-medium">{days[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skill grades */}
          <div className="bg-[#141720] border border-white/5 rounded-2xl p-6">
            <div className="mb-5">
              <h3 className="font-black text-white">Skill Grades</h3>
              <p className="text-xs text-white/30 mt-0.5">Mastery by category</p>
            </div>
            <div className="space-y-3.5">
              {skills.map((s) => (
                <div key={s.name} className="flex items-center gap-3">
                  <span className="text-xs text-white/30 w-20 font-medium">{s.name}</span>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${s.pct}%`,
                        background: s.pct < 50 ? "#f97316" : s.pct < 70 ? "#fbbf24" : "#22c55e",
                      }}
                    />
                  </div>
                  <span
                    className="text-xs font-black w-8 text-right"
                    style={{ color: s.pct < 50 ? "#f97316" : s.pct < 70 ? "#fbbf24" : "#22c55e" }}
                  >
                    {s.grade}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sparring CTA */}
        <div className="bg-[#141720] border border-white/5 rounded-2xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-lg">⚔</div>
            <div>
              <div className="font-black text-white text-sm">Sparring Mode</div>
              <div className="text-xs text-white/30 mt-0.5">Challenge yourself with a timed client brief</div>
            </div>
          </div>
          <button className="text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors border border-orange-500/20 px-4 py-2 rounded-lg hover:border-orange-500/40">
            Start Spar →
          </button>
        </div>
      </main>
    </div>
  );
}
