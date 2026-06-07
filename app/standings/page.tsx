"use client";

import { useEffect, useRef, useState } from "react";
import PageFrame from "@/components/PageFrame";
import FootballScrollBg from "@/components/FootballScrollBg";
import { StandingGroup, apiFootball, worldCupEndpoint } from "@/components/worldcupApi";
import STATIC_GROUPS from "@/lib/data/world-cup-48";

type Row = {
  name: string;
  flag: string;
  logo?: string;
  p: number; w: number; d: number; l: number;
  gf: number; ga: number; gd: number; pts: number;
};

type GroupData = { group: string; rows: Row[] };

function staticGroups(): GroupData[] {
  return STATIC_GROUPS.map((g) => ({
    group: g.group,
    rows: g.teams.map((t) => ({ name: t.name, flag: t.flag, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 }))
  }));
}

function fromApi(raw: StandingGroup[]): GroupData[] {
  return raw.map((g) => ({
    group: g.group,
    rows: g.rows.map((r) => ({
      name: r.team.name ?? "",
      flag: "",
      logo: r.team.logo,
      p: r.all?.played ?? 0,
      w: r.all?.win ?? 0,
      d: r.all?.draw ?? 0,
      l: r.all?.lose ?? 0,
      gf: r.all?.goals?.for ?? 0,
      ga: r.all?.goals?.against ?? 0,
      gd: r.goalsDiff ?? 0,
      pts: r.points ?? 0
    }))
  }));
}

export default function StandingsPage() {
  const [groups, setGroups] = useState<GroupData[]>(staticGroups);

  useEffect(() => {
    apiFootball<Array<{ league?: { standings?: StandingGroup["rows"][] } }>>(
      worldCupEndpoint("/standings")
    )
      .then((response) => {
        const parsed: StandingGroup[] = (response[0]?.league?.standings ?? []).map((rows, i) => ({
          group: rows[0]?.group ?? `Group ${String.fromCharCode(65 + i)}`,
          rows
        }));
        if (parsed.length > 0) setGroups(fromApi(parsed));
      })
      .catch(() => {/* keep static data */});
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={scrollRef}>
      <FootballScrollBg scrollRef={scrollRef} style={{ transform: 'scale(1.4)', transformOrigin: 'center center' }} />
      <PageFrame eyebrow="Tables" title="Standings">
      <div className="grid gap-5 lg:grid-cols-2">
        {groups.slice(0, 12).map((group) => (
          <section key={group.group} className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] backdrop-blur-md">
            <h2 className="border-b border-white/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/76">
              {group.group}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead className="text-xs uppercase tracking-[0.14em] text-white/38">
                  <tr className="border-b border-white/10">
                    <th className="px-4 py-3 text-left">Team</th>
                    {["P", "W", "D", "L", "GF", "GA", "GD", "Pts"].map((h) => (
                      <th key={h} className="px-2 py-3 text-right">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row, i) => (
                    <tr key={row.name} className={`border-b border-white/5 ${i < 2 ? "bg-[#00bfa6]/10" : ""}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {row.logo
                            ? <img className="h-6 w-6 rounded-full object-contain" src={row.logo} alt="" />
                            : <span className="text-xl leading-none">{row.flag}</span>}
                          <span className="font-medium text-white/86">{row.name}</span>
                        </div>
                      </td>
                      <td className="px-2 py-3 text-right tabular-nums text-white/70">{row.p}</td>
                      <td className="px-2 py-3 text-right tabular-nums text-white/70">{row.w}</td>
                      <td className="px-2 py-3 text-right tabular-nums text-white/70">{row.d}</td>
                      <td className="px-2 py-3 text-right tabular-nums text-white/70">{row.l}</td>
                      <td className="px-2 py-3 text-right tabular-nums text-white/70">{row.gf}</td>
                      <td className="px-2 py-3 text-right tabular-nums text-white/70">{row.ga}</td>
                      <td className="px-2 py-3 text-right tabular-nums text-white/70">{row.gd}</td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums text-white">{row.pts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
      </PageFrame>
    </div>
  );
}
