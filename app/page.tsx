"use client";
 
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import FootballHero from "@/components/FootballHero";
import { useCountdown } from "@/components/useCountdown";
import { STATIC_FIXTURES, TEAM_FLAGS, Fixture } from "@/lib/data/world-cup-48";
import { apiFootball, worldCupEndpoint, formatIstTime } from "@/components/worldcupApi";
import { WC_LEAGUE_ID } from "@/lib/constants";
 
// ─── helpers ────────────────────────────────────────────────────────────────
 
function toISTDateStr(utcDate: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(utcDate));
}
 
function todayIST() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
 
function getMatchDay(fixtures: Fixture[]): Fixture[] {
  const today = todayIST();
  const todayMatches = fixtures.filter((f) => toISTDateStr(f.dateIST) === today);
  if (todayMatches.length > 0) return todayMatches;
  const future = fixtures
    .filter((f) => new Date(f.dateIST).getTime() > Date.now())
    .sort((a, b) => new Date(a.dateIST).getTime() - new Date(b.dateIST).getTime());
  if (future.length === 0) return [];
  const nextDate = toISTDateStr(future[0].dateIST);
  return future.filter((f) => toISTDateStr(f.dateIST) === nextDate);
}
 
// ─── Section 1: Today's Matches ─────────────────────────────────────────────
 
function MatchDayCard({ fix }: { fix: Fixture }) {
  const countdown = useCountdown(fix.dateIST);
  return (
    <div className="flex-shrink-0 w-48 rounded-xl border border-white/10 bg-white/5 p-4 flex flex-col gap-2">
      <div className="text-center text-xs text-white/40 truncate">{fix.venue}</div>
      <div className="flex items-center justify-between gap-1">
        <div className="flex flex-col items-center gap-1 flex-1">
          <span className="text-2xl">{TEAM_FLAGS[fix.home] ?? "🏳"}</span>
          <span className="text-[0.6rem] text-center text-white/70 leading-tight">{fix.home}</span>
        </div>
        <span className="text-white/30 text-xs font-bold">VS</span>
        <div className="flex flex-col items-center gap-1 flex-1">
          <span className="text-2xl">{TEAM_FLAGS[fix.away] ?? "🏳"}</span>
          <span className="text-[0.6rem] text-center text-white/70 leading-tight">{fix.away}</span>
        </div>
      </div>
      <div className="text-center text-xs text-white/60">{formatIstTime(fix.dateIST)}</div>
      {countdown && <div className="text-center text-[0.65rem] text-emerald-400">{countdown}</div>}
    </div>
  );
}
 
function TodaysMatches() {
  const matches = getMatchDay(STATIC_FIXTURES);
  const isToday = matches.length > 0 && toISTDateStr(matches[0].dateIST) === todayIST();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
 
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);
 
  return (
    <section
      ref={sectionRef}
      className="px-4 py-6"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(10px)",
        borderRadius: 12,
        margin: "0 1rem 1rem",
      }}
    >
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
        {isToday ? "Today's Matches" : "Next Match Day"}
      </h2>
      {matches.length === 0 ? (
        <p className="text-white/30 text-sm">No upcoming matches found.</p>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {matches.map((f) => <MatchDayCard key={f.id} fix={f} />)}
        </div>
      )}
    </section>
  );
}
 
// ─── Section 2: Live Now ─────────────────────────────────────────────────────
 
type LiveFixture = {
  fixture: { id: number; status: { elapsed: number } };
  teams: { home: { name: string }; away: { name: string } };
  goals: { home: number; away: number };
};
 
function LiveNow() {
  const [liveMatches, setLiveMatches] = useState<LiveFixture[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
 
  async function fetchLive() {
    try {
      const data = await apiFootball<LiveFixture[]>(
        worldCupEndpoint("/fixtures", { league: WC_LEAGUE_ID, season: 2026, live: "all" })
      );
      setLiveMatches(Array.isArray(data) ? data : []);
    } catch {
      // silently ignore
    }
  }
 
  useEffect(() => {
    fetchLive();
    intervalRef.current = setInterval(fetchLive, 30_000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);
 
  if (liveMatches.length === 0) return null;
 
  return (
    <section className="px-4 py-6">
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
        </span>
        Live Now
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {liveMatches.map((m) => (
          <div key={m.fixture.id} className="flex-shrink-0 w-48 rounded-xl border border-red-500/30 bg-red-500/5 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[0.6rem] font-bold uppercase tracking-widest text-red-400 border border-red-500/40 px-1.5 py-0.5 rounded-full">LIVE</span>
              <span className="text-xs text-white/40">{m.fixture.status?.elapsed ?? 0}&apos;</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>{TEAM_FLAGS[m.teams.home.name ?? ""] ?? "🏳"} {m.teams.home.name}</span>
              <span className="font-bold text-white mx-1">{m.goals?.home ?? 0} – {m.goals?.away ?? 0}</span>
              <span>{m.teams.away.name} {TEAM_FLAGS[m.teams.away.name ?? ""] ?? "🏳"}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
 
// ─── Section 3: Quick Stats Strip ───────────────────────────────────────────
 
function QuickStats() {
  const played = STATIC_FIXTURES.filter(
    (f) => new Date(f.dateIST).getTime() <= Date.now()
  ).length;
  const total = STATIC_FIXTURES.length;
 
  const stats = [
    { label: "Total Goals", value: 0 },
    { label: "Matches Played", value: played },
    { label: "Remaining", value: total - played },
  ];
 
  return (
    <section className="px-4 py-6">
      <div className="grid grid-cols-3 gap-3">
        {stats.map(({ label, value }) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
            <div className="text-3xl font-bold text-white">{value}</div>
            <div className="mt-1 text-[0.6rem] uppercase tracking-widest text-white/40">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
 
// ─── Footer ───────────────────────────────────────────────────────────────────
 
function Footer() {
  return (
    <footer className="mt-4 border-t border-white/8 px-4 py-8 text-center">
      <div className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">
        FIFA World Cup 2026™
      </div>
      <div className="text-xs text-white/25 mt-1">USA · Canada · Mexico</div>
      <nav className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs uppercase tracking-widest text-white/30">
        {[
          { href: "/schedule", label: "Schedule" },
          { href: "/standings", label: "Standings" },
          { href: "/stats", label: "Stats" },
          { href: "/predictions", label: "Predictions" },
          { href: "/myteam", label: "My Team" },
        ].map(({ href, label }) => (
          <Link key={href} href={href} className="hover:text-white/60 transition-colors">{label}</Link>
        ))}
      </nav>
    </footer>
  );
}
 
// ─── Page ────────────────────────────────────────────────────────────────────
 
export default function Home() {
  return (
    <div className="min-h-screen text-white">
      <FootballHero />
      <TodaysMatches />
      <LiveNow />
      <QuickStats />
      <Footer />
    </div>
  );
}