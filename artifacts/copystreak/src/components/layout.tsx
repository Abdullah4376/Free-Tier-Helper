import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  GraduationCap,
  MessageSquareHeart,
  FolderOpen,
  Swords,
  LineChart,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard, emoji: "⊞" },
  { href: "/learn", label: "Learn", icon: GraduationCap, emoji: "◎" },
  { href: "/sparring", label: "Sparring", icon: Swords, emoji: "⚔" },
  { href: "/portfolio", label: "Portfolio", icon: FolderOpen, emoji: "◫" },
  { href: "/feedback", label: "AI Feedback", icon: MessageSquareHeart, emoji: "✦" },
  { href: "/analytics", label: "Analytics", icon: LineChart, emoji: "⟋" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex min-h-screen w-full overflow-hidden">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-100"
          style={{
            background: "radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Sidebar */}
      <aside
        className="w-56 flex flex-col py-5 px-3 shrink-0 relative"
        style={{
          background: "rgba(255,255,255,0.025)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 px-2 mb-6 group">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center relative overflow-hidden transition-transform group-hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #ff8c42, #f97316)",
              boxShadow: "0 4px 16px rgba(249,115,22,0.45)",
            }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.2), transparent)" }}
            />
            <Zap className="h-4 w-4 text-white relative z-10" strokeWidth={2.5} />
          </div>
          <span className="font-black text-lg tracking-tight text-white font-mono">CopyStreak</span>
        </Link>

        {/* Streak pill */}
        <div
          className={cn(
            "mx-1 mb-5 rounded-2xl p-3 relative overflow-hidden transition-all duration-300 cursor-default",
            "animate-slide-up stagger-1"
          )}
          style={{
            background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(249,115,22,0.06))",
            border: "1px solid rgba(249,115,22,0.2)",
          }}
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background: "radial-gradient(ellipse at top left, rgba(249,115,22,0.25) 0%, transparent 60%)",
            }}
          />
          <div className="flex items-center gap-3 relative">
            <span className="text-2xl leading-none animate-flame select-none">🔥</span>
            <div>
              <div
                className="font-black text-xl leading-none"
                style={{
                  background: "linear-gradient(135deg, #ff8c42, #fbbf24)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                7
              </div>
              <div className="text-[10px] text-orange-300/60 font-semibold mt-0.5">day streak</div>
            </div>
            <div
              className="ml-auto text-[10px] font-black text-orange-400/70 uppercase tracking-wide border border-orange-500/20 rounded-lg px-1.5 py-0.5"
              style={{ background: "rgba(249,115,22,0.1)" }}
            >
              🏆 Top 5%
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="space-y-0.5 flex-1">
          {NAV_ITEMS.map((item, i) => {
            const Icon = item.icon;
            const isActive =
              location === item.href ||
              (location.startsWith(item.href) && item.href !== "/");
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer relative overflow-hidden group transition-all duration-200",
                    "animate-slide-up",
                    `stagger-${i + 2}`
                  )}
                  style={{
                    background: isActive
                      ? "linear-gradient(90deg, rgba(249,115,22,0.18), rgba(249,115,22,0.07))"
                      : "transparent",
                    border: isActive
                      ? "1px solid rgba(249,115,22,0.22)"
                      : "1px solid transparent",
                  }}
                >
                  {isActive && (
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                      style={{ background: "#f97316", boxShadow: "0 0 8px #f97316" }}
                    />
                  )}
                  <Icon
                    className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110"
                    style={{ color: isActive ? "#fb923c" : "rgba(255,255,255,0.3)" }}
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: isActive ? "white" : "rgba(255,255,255,0.38)" }}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <div
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: "#f97316", boxShadow: "0 0 6px #f97316" }}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Level progress */}
        <div
          className="pt-4 mt-2 px-1 space-y-2 animate-slide-up stagger-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/25">
              Level 3
            </span>
            <span className="text-[10px] font-bold text-orange-400/60">62%</span>
          </div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: mounted ? "62%" : "0%",
                background: "linear-gradient(90deg, #f97316, #fbbf24)",
                boxShadow: "0 0 10px rgba(249,115,22,0.6)",
                transition: "width 1.2s cubic-bezier(0.34,1.56,0.64,1) 0.5s",
              }}
            />
          </div>
          <div className="text-[10px] text-white/25 font-medium leading-snug">
            Copy Craftsman · 380 XP to next
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
