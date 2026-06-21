import { useListSkills, useGetActivityHistory, useGetDashboardSummary } from "@workspace/api-client-react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Area, AreaChart } from "recharts";

export default function Analytics() {
  const { data: skills, isLoading: isLoadingSkills } = useListSkills();
  const { data: history, isLoading: isLoadingHistory } = useGetActivityHistory({ days: 30 });
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();

  if (isLoadingSkills || isLoadingHistory || isLoadingSummary) {
    return (
      <div className="space-y-6">
        {[1, 2].map(i => (
          <div key={i} className="glass-card rounded-2xl h-80 animate-shimmer" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      <div className="animate-slide-up">
        <h1 className="text-3xl font-black tracking-tight text-white">Analytics</h1>
        <p className="text-white/40 text-sm mt-1">Data-driven progression tracking.</p>
      </div>

      {/* Summary pills */}
      <div className="flex gap-3 flex-wrap animate-slide-up" style={{ animationDelay: "0.1s" }}>
        {[
          { label: "Lessons Complete", value: String(summary?.totalLessonsCompleted ?? 0), color: "#f97316" },
          { label: "Total XP Earned", value: (summary?.totalXp ?? 0).toLocaleString(), color: "#fbbf24" },
          { label: "Best Streak", value: `${summary?.longestStreak ?? 0} days`, color: "#22c55e" },
          { label: "Words Written", value: (summary?.totalWordsWritten ?? 0).toLocaleString(), color: "#818cf8" },
        ].map((p) => (
          <div
            key={p.label}
            className="glass-card rounded-2xl px-5 py-3 flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full" style={{ background: p.color, boxShadow: `0 0 8px ${p.color}` }} />
            <span className="text-xs text-white/35 font-semibold">{p.label}</span>
            <span className="font-black text-white text-sm">{p.value}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Skill radar */}
        <div
          className="glass-card rounded-2xl p-6 animate-slide-up"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="mb-5">
            <h3 className="font-black text-white text-sm">Skill Mastery</h3>
            <p className="text-[11px] text-white/30 mt-0.5">Proficiency across key copywriting domains</p>
          </div>
          {skills && skills.length > 0 ? (
            <ResponsiveContainer width="100%" height={340}>
              <RadarChart data={skills} margin={{ top: 16, right: 24, bottom: 16, left: 24 }}>
                <PolarGrid stroke="rgba(255,255,255,0.07)" />
                <PolarAngleAxis
                  dataKey="skillName"
                  fontSize={10}
                  tick={{ fill: "rgba(255,255,255,0.4)", fontWeight: 600 }}
                />
                <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                <Radar
                  name="Mastery Level"
                  dataKey="masteryLevel"
                  stroke="#f97316"
                  strokeWidth={2}
                  fill="#f97316"
                  fillOpacity={0.2}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,17,25,0.97)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "white",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-80 flex items-center justify-center text-white/25 text-sm text-center px-8">
              Complete a few lessons to start mapping your skill mastery
            </div>
          )}
        </div>

        {/* Writing volume line chart */}
        <div
          className="glass-card rounded-2xl p-6 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="mb-5">
            <h3 className="font-black text-white text-sm">Writing Volume</h3>
            <p className="text-[11px] text-white/30 mt-0.5">Total words written over 30 days</p>
          </div>
          {history && history.length > 0 ? (
            <ResponsiveContainer width="100%" height={340}>
              <AreaChart data={history} margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis
                  dataKey="date"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "rgba(255,255,255,0.25)", fontWeight: 600 }}
                  tickFormatter={v => new Date(v).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                />
                <YAxis
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "rgba(255,255,255,0.2)" }}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,17,25,0.97)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "white",
                  }}
                  labelFormatter={v => new Date(v).toLocaleDateString(undefined, { month: "long", day: "numeric" })}
                />
                <Area
                  type="monotone"
                  dataKey="wordsWritten"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  fill="url(#areaGrad)"
                  dot={{ r: 3, fill: "#f97316", strokeWidth: 0 }}
                  activeDot={{ r: 5, fill: "#f97316", strokeWidth: 2, stroke: "rgba(249,115,22,0.3)" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-80 flex items-center justify-center text-white/25 text-sm text-center px-8">
              No activity data yet — start writing to see your volume chart
            </div>
          )}
        </div>
      </div>

      {/* Skill breakdown table */}
      {skills && skills.length > 0 && (
        <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.25s" }}>
          <h3 className="font-black text-white text-sm mb-5">Skill Breakdown</h3>
          <div className="space-y-3">
            {skills.map((skill: any, i: number) => {
              const pct = (skill.masteryLevel / 5) * 100;
              const color = pct >= 70 ? "#22c55e" : pct >= 40 ? "#f59e0b" : "#f97316";
              return (
                <div key={skill.skillName} className="flex items-center gap-4">
                  <span className="text-xs text-white/40 font-semibold w-36 shrink-0">{skill.skillName}</span>
                  <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${color}99, ${color})`,
                        boxShadow: `0 0 8px ${color}55`,
                        transition: `width 1s cubic-bezier(0.34,1.56,0.64,1) ${i * 60}ms`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-black w-12 text-right" style={{ color }}>{skill.masteryLevel}/5</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
