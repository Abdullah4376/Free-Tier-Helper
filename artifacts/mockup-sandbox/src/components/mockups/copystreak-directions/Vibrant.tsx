import "./group.css";

const NAV = [
  { label: "Dashboard", icon: "⊞", active: true },
  { label: "Learn", icon: "◎" },
  { label: "Sparring", icon: "⚔" },
  { label: "Portfolio", icon: "◫" },
  { label: "AI Feedback", icon: "✦" },
  { label: "Analytics", icon: "⟋" },
];

const skills = [
  { name: "Headlines", pct: 72 },
  { name: "Email Copy", pct: 58 },
  { name: "Story Arcs", pct: 41 },
  { name: "CTA Writing", pct: 85 },
];

const activity = [40, 90, 60, 120, 200, 80, 150];
const days = ["M", "T", "W", "T", "F", "S", "S"];

export function Vibrant() {
  const maxBar = Math.max(...activity);

  return (
    <div className="flex h-screen bg-[#F8F8F8] font-sans text-[#1A1A2E] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-100 flex flex-col py-5 px-3 shadow-sm shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-3 mb-6">
          <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-200">
            <span className="text-white font-black text-sm">CS</span>
          </div>
          <span className="font-black text-lg tracking-tight text-[#1A1A2E]">CopyStreak</span>
        </div>

        {/* Streak pill */}
        <div className="mx-3 mb-5 bg-orange-50 border border-orange-200 rounded-xl p-3 flex items-center gap-3">
          <div className="text-2xl leading-none">🔥</div>
          <div>
            <div className="font-black text-lg text-orange-500 leading-none">7</div>
            <div className="text-xs text-orange-400 font-semibold">day streak</div>
          </div>
          <div className="ml-auto bg-orange-100 rounded-lg px-2 py-1">
            <span className="text-xs font-bold text-orange-600">🏆 Top 5%</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="space-y-0.5 flex-1">
          {NAV.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
                item.active
                  ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}
            >
              <span className="text-base leading-none">{item.icon}</span>
              <span className={`text-sm font-semibold`}>{item.label}</span>
            </div>
          ))}
        </nav>

        {/* Level badge */}
        <div className="mx-3 mt-4">
          <div className="text-xs text-gray-400 font-semibold mb-1.5 uppercase tracking-wider">Level 3</div>
          <div className="font-bold text-sm text-gray-700 mb-1.5">Copy Craftsman</div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full" style={{ width: "62%" }} />
          </div>
          <div className="text-xs text-gray-400 mt-1">380 XP to next level</div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Welcome back 👋</h1>
            <p className="text-gray-500 mt-0.5">Ready to sharpen your copy? You're on a roll.</p>
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-orange-200 transition-all hover:shadow-orange-300 hover:-translate-y-0.5">
            <span>⚡</span>
            <span>Continue: AIDA Formula</span>
            <span className="opacity-80">→</span>
          </button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Streak", value: "7 Days", sub: "Longest: 12", icon: "🔥", color: "orange" },
            { label: "Level 3", value: "Copy Craftsman", sub: "380 XP to next", icon: "🏆", color: "yellow" },
            { label: "Words Written", value: "4,820", sub: "Across 14 lessons", icon: "✍️", color: "blue" },
            { label: "Portfolio Items", value: "6", sub: "View portfolio →", icon: "📁", color: "green" },
          ].map((card) => (
            <div key={card.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{card.label}</span>
                <span className="text-xl">{card.icon}</span>
              </div>
              <div className="font-black text-xl text-gray-900 leading-tight">{card.value}</div>
              <div className="text-xs text-gray-400 mt-1">{card.sub}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-2 gap-5">
          {/* Activity */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-black text-gray-900">Activity</h3>
                <p className="text-xs text-gray-400">Words written per day</p>
              </div>
              <span className="text-xs bg-orange-50 text-orange-600 font-bold px-3 py-1 rounded-full">Last 7 Days</span>
            </div>
            <div className="flex items-end gap-2 h-28">
              {activity.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-lg transition-all"
                    style={{
                      height: `${(v / maxBar) * 100}%`,
                      background: i === 4 ? "#f97316" : "#FED7AA",
                    }}
                  />
                  <span className="text-xs text-gray-400 font-medium">{days[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="mb-5">
              <h3 className="font-black text-gray-900">Skill Mastery</h3>
              <p className="text-xs text-gray-400">Focus on your weakest areas</p>
            </div>
            <div className="space-y-3">
              {skills.map((s) => (
                <div key={s.name} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">{s.name}</span>
                    <span className="text-gray-400 font-bold">{s.pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${s.pct}%`,
                        background: s.pct < 50 ? "#f97316" : s.pct < 70 ? "#fbbf24" : "#22c55e",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Next lesson card */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 text-white shadow-lg shadow-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Up Next · Section 3</div>
              <h3 className="text-xl font-black">The AIDA Formula</h3>
              <p className="text-sm opacity-80 mt-1">Attention → Interest → Desire → Action</p>
              <div className="flex items-center gap-3 mt-3">
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">+50 XP</span>
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">~15 min</span>
              </div>
            </div>
            <button className="bg-white text-orange-500 font-black px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors shadow-sm">
              Start →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
