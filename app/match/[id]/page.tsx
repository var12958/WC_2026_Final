"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import PageFrame from "@/components/PageFrame";
import { Fixture, FixturePlayerStats, Lineup, apiFootball, formatIstDate, formatIstTime, worldCupEndpoint } from "@/components/worldcupApi";

function XI({ lineup }: { lineup?: Lineup }) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {lineup?.team?.logo ? <img className="h-9 w-9 rounded-full object-contain" src={lineup.team.logo} alt="" /> : null}
          <h2 className="truncate text-lg font-semibold text-white">{lineup?.team?.name ?? "Team"}</h2>
        </div>
        <span className="text-sm text-[#00bfa6]">{lineup?.formation ?? "TBA"}</span>
      </div>
      <div className="space-y-2">
        {(lineup?.startXI ?? []).map(({ player }) => (
          <div key={player?.id ?? player?.name} className="grid grid-cols-[44px_1fr_48px] rounded-md bg-white/5 px-3 py-2 text-sm">
            <span className="tabular-nums text-white/45">{player?.number ?? "-"}</span>
            <span className="truncate font-medium text-white/82">{player?.name ?? "Player TBA"}</span>
            <span className="text-right text-white/45">{player?.pos ?? ""}</span>
          </div>
        ))}
        {(lineup?.startXI ?? []).length === 0 ? <p className="text-sm text-white/54">Lineup has not been published yet.</p> : null}
      </div>
    </section>
  );
}

export default function MatchDetailPage() {
  const params = useParams<{ id: string }>();
  const search = useSearchParams();
  const id = params.id;
  const home = search.get("home");
  const away = search.get("away");
  const [lineups, setLineups] = useState<Lineup[]>([]);
  const [players, setPlayers] = useState<FixturePlayerStats[]>([]);
  const [h2h, setH2h] = useState<Fixture[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setError("");
        setLoading(true);
        const [lineupData, playerData, h2hData] = await Promise.all([
          apiFootball<Lineup[]>(worldCupEndpoint("/fixtures/lineups", { fixture: id })),
          apiFootball<FixturePlayerStats[]>(worldCupEndpoint("/fixtures/players", { fixture: id })),
          home && away ? apiFootball<Fixture[]>(worldCupEndpoint("/fixtures/headtohead", { h2h: `${home}-${away}` })) : Promise.resolve([])
        ]);
        setLineups(lineupData);
        setPlayers(playerData);
        setH2h(h2hData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load match details.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [away, home, id]);

  return (
    <PageFrame eyebrow={`Fixture ${id}`} title="Match Detail">
      {loading ? <div className="grid gap-4 lg:grid-cols-2"><div className="skeleton h-96" /><div className="skeleton h-96" /></div> : null}
      {error ? <div className="rounded-lg border border-red-400/20 bg-red-500/10 p-5 text-red-100">{error}</div> : null}
      {!loading && !error ? (
        <div className="space-y-8">
          <div className="grid gap-4 lg:grid-cols-2">
            <XI lineup={lineups[0]} />
            <XI lineup={lineups[1]} />
          </div>

          <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md">
            <h2 className="mb-4 text-lg font-semibold uppercase tracking-[0.16em] text-white/72">Player Stats</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {players.map((team) => (
                <div key={team.team?.id ?? team.team?.name}>
                  <div className="mb-3 flex items-center gap-2 font-semibold text-white/84">
                    {team.team?.logo ? <img className="h-7 w-7 rounded-full object-contain" src={team.team.logo} alt="" /> : null}
                    {team.team?.name}
                  </div>
                  <div className="space-y-2">
                    {(team.players ?? []).slice(0, 14).map((item) => {
                      const stats = item.statistics?.[0];
                      return (
                        <div key={item.player?.id ?? item.player?.name} className="grid grid-cols-[1fr_64px_64px_64px] rounded-md bg-white/5 px-3 py-2 text-sm">
                          <span className="truncate text-white/82">{item.player?.name}</span>
                          <span className="text-right tabular-nums text-white/55">{stats?.games?.minutes ?? 0}'</span>
                          <span className="text-right tabular-nums text-white/55">G {stats?.goals?.total ?? 0}</span>
                          <span className="text-right tabular-nums text-white/55">A {stats?.goals?.assists ?? 0}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
              {players.length === 0 ? <p className="text-sm text-white/54">Player stats are not available yet.</p> : null}
            </div>
          </section>

          <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md">
            <h2 className="mb-4 text-lg font-semibold uppercase tracking-[0.16em] text-white/72">Head to Head</h2>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {h2h.slice(0, 9).map((match) => (
                <div key={match.fixture.id} className="rounded-md bg-white/5 p-3 text-sm">
                  <div className="mb-2 text-xs uppercase tracking-[0.14em] text-white/42">{formatIstDate(match.fixture.date)} · {formatIstTime(match.fixture.date)} IST</div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate">{match.teams.home.name}</span>
                    <span className="font-semibold tabular-nums text-white">{match.goals?.home ?? 0} - {match.goals?.away ?? 0}</span>
                    <span className="truncate text-right">{match.teams.away.name}</span>
                  </div>
                </div>
              ))}
              {h2h.length === 0 ? <p className="text-sm text-white/54">Head-to-head data is not available for this fixture yet.</p> : null}
            </div>
          </section>
        </div>
      ) : null}
    </PageFrame>
  );
}
