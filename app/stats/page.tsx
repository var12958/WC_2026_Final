"use client";

import { useEffect, useState } from "react";
import PageFrame from "@/components/PageFrame";
import { TopScorer, apiFootball, worldCupEndpoint } from "@/components/worldcupApi";

export default function StatsPage() {
  const [players, setPlayers] = useState<TopScorer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setError("");
        setLoading(true);
        setPlayers(await apiFootball<TopScorer[]>(worldCupEndpoint("/players/topscorers")));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load Golden Boot leaderboard.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <PageFrame eyebrow="Player Stats" title="Golden Boot">
      {loading ? <div className="space-y-3">{Array.from({ length: 10 }, (_, i) => <div key={i} className="skeleton h-16" />)}</div> : null}
      {error ? <div className="rounded-lg border border-red-400/20 bg-red-500/10 p-5 text-red-100">{error}</div> : null}
      {!loading && !error ? (
        <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] backdrop-blur-md">
          <div className="grid grid-cols-[64px_1fr_90px_90px] border-b border-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/42">
            <span>Rank</span><span>Player</span><span className="text-right">Goals</span><span className="text-right">Assists</span>
          </div>
          {players.map((item, index) => {
            const stats = item.statistics?.[0];
            return (
              <div key={item.player?.id ?? item.player?.name ?? index} className="grid grid-cols-[64px_1fr_90px_90px] items-center border-b border-white/5 px-4 py-4">
                <span className="text-lg font-semibold tabular-nums text-[#00bfa6]">{index + 1}</span>
                <div className="flex min-w-0 items-center gap-3">
                  {stats?.team?.logo ? <img className="h-8 w-8 rounded-full object-contain" src={stats.team.logo} alt="" /> : null}
                  <span className="truncate font-semibold text-white/88">{item.player?.name ?? "Unknown player"}</span>
                </div>
                <span className="text-right text-lg font-semibold tabular-nums text-white">{stats?.goals?.total ?? 0}</span>
                <span className="text-right tabular-nums text-white/70">{stats?.goals?.assists ?? 0}</span>
              </div>
            );
          })}
        </div>
      ) : null}
    </PageFrame>
  );
}
