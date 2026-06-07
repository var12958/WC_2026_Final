"use client";

import Link from "next/link";
import { Fixture, formatIstTime, getMatchState } from "./worldcupApi";
import { useCountdown } from "./useCountdown";

function Flag({ src, alt }: { src?: string; alt?: string }) {
  return src ? (
    <img className="h-10 w-10 rounded-full object-contain ring-1 ring-white/15" src={src} alt={alt ?? ""} />
  ) : (
    <span className="h-10 w-10 rounded-full bg-white/10" />
  );
}

export default function MatchCard({ match }: { match: Fixture }) {
  const countdown = useCountdown(match.fixture.date);
  const state = getMatchState(match);
  const homeGoals = match.goals?.home ?? 0;
  const awayGoals = match.goals?.away ?? 0;

  return (
    <Link
      href={`/match/${match.fixture.id}?home=${match.teams.home.id ?? ""}&away=${match.teams.away.id ?? ""}`}
      className="group block rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-2xl shadow-black/20 backdrop-blur-md transition hover:border-white/24 hover:bg-white/[0.075]"
    >
      <div className="mb-4 flex items-center justify-between text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-white/45">
        <span>{formatIstTime(match.fixture.date)} IST</span>
        {state.isLive ? <span className="live-badge">Live</span> : null}
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
          <Flag src={match.teams.home.logo} alt={match.teams.home.name} />
          <span className="w-full truncate text-sm font-semibold text-white/88">{match.teams.home.name}</span>
        </div>
        <div className="min-w-16 text-center">
          {state.isFinished || state.isLive ? (
            <span className="text-2xl font-semibold tabular-nums text-white">{homeGoals} - {awayGoals}</span>
          ) : (
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/36">vs</span>
          )}
        </div>
        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
          <Flag src={match.teams.away.logo} alt={match.teams.away.name} />
          <span className="w-full truncate text-sm font-semibold text-white/88">{match.teams.away.name}</span>
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/10 pt-3 text-xs text-white/52">
        <span className="min-w-0 truncate">{match.fixture.venue?.name ?? "Venue TBA"}</span>
        {state.isUpcoming ? <span className="shrink-0 font-semibold text-[#00bfa6]">{countdown}</span> : null}
      </div>
    </Link>
  );
}
