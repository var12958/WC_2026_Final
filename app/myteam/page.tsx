"use client";

import { useEffect, useMemo, useState } from "react";
import PageFrame from "@/components/PageFrame";
import { STATIC_FIXTURES, TEAM_FLAGS, Fixture } from "@/lib/data/world-cup-48";
import STATIC_GROUPS from "@/lib/data/world-cup-48";
import { useCountdown } from "@/components/useCountdown";
import DreamTeam from "@/components/DreamTeam";

const MASCOT: Record<string, string> = {
  "USA": "/mascot/Bald_eagle_USA_mascot_202606031146.jpeg",
  "Mexico": "/mascot/Jaguar_Mexico_football_mascot_202606031146.jpeg",
  "Canada": "/mascot/Moose_Canada_football_mascot_jersey_202606031146.jpeg",
  "Ecuador": "/mascot/Flamingo_mascot_wearing_jersey_202606031146.jpeg",
  "Argentina": "/mascot/Jaguar_Argentina_football_mascot_202606031146.jpeg",
  "Brazil": "/mascot/Macaw_wearing_Brazil_jersey_202606031146.jpeg",
  "Colombia": "/mascot/Funko_Pop_fighting_bull_mascot_202606031146.jpeg",
  "Paraguay": "/mascot/African_lion_football_mascot_202606031146.jpeg",
  "Uruguay": "/mascot/Capybara_Uruguay_football_mascot_202606031146.jpeg",
  "Panama": "/mascot/Harpy_eagle_Panama_mascot_202606031146.jpeg",
  "Haiti": "/mascot/Hispaniolan_trogon_Haiti_mascot_202606031146.jpeg",
  "France": "/mascot/Gallic_rooster_France_mascot_jersey_202606031146.jpeg",
  "Germany": "/mascot/Funko_Pop_Germany_football_mascot_202606031146.jpeg",
  "Portugal": "/mascot/Barcelos_rooster_Portugal_mascot_202606031146.jpeg",
  "Belgium": "/mascot/Lion_mascot_wearing_jersey_202606031146.jpeg",
  "Spain": "/mascot/Funko_Pop_fighting_bull_mascot_202606031146.jpeg",
  "Netherlands": "/mascot/Lion_Netherlands_football_mascot_202606031146.jpeg",
  "Croatia": "/mascot/Marten_Croatia_football_mascot_j\u2026_202606031146.jpeg",
  "Austria": "/mascot/Eagle_mascot_wearing_Austria_jersey_202606031146.jpeg",
  "England": "/mascot/Lion_mascot_wearing_jersey_202606031146_2.jpeg",
  "Switzerland": "/mascot/Alpine_ibex_Switzerland_mascot_202606031146.jpeg",
  "Norway": "/mascot/Moose_wearing_Norway_jersey_202606031146.jpeg",
  "Bosnia & Herzegovina": "/mascot/Golden_lily_dragon_Bosnia_mascot_202606031146.jpeg",
  "Scotland": "/mascot/Unicorn_wearing_Scotland_jersey_202606031146.jpeg",
  "Morocco": "/mascot/Atlas_lion_Morocco_mascot_202606031146.jpeg",
  "Egypt": "/mascot/Funko_Pop_Egypt_football_mascot_202606031146.jpeg",
  "South Africa": "/mascot/Funko_Pop_springbok_mascot_202606031146.jpeg",
  "Saudi Arabia": "/mascot/Camel_Saudi_Arabia_football_mascot_202606031146.jpeg",
  "IR Iran": "/mascot/Persian_lion_Iran_mascot_202606031146.jpeg",
  "Uzbekistan": "/mascot/Snow_leopard_Uzbekistan_mascot_c\u2026_202606031146.jpeg",
  "Japan": "/mascot/Red_crowned_crane_football_mascot_202606031146.jpeg",
  "Korea Republic": "/mascot/Tiger_mascot_wearing_football_je\u2026_202606031146.jpeg",
  "Australia": "/mascot/Kangaroo_mascot_wearing_jersey_202606031146.jpeg",
  "New Zealand": "/mascot/Kiwi_bird_mascot_New_Zealand_202606031146.jpeg",
  "Algeria": "/mascot/Fennec_fox_Algeria_mascot_202606031146.jpeg",
  "Tunisia": "/mascot/Funko_Pop_falcon_Tunisia_mascot_202606031146.jpeg",
  "Ghana": "/mascot/Black_star_lion_Ghana_mascot_202606031146.jpeg",
  "Sweden": "/mascot/Elk_wearing_Sweden_jersey_202606031146.jpeg",
  "Côte d'Ivoire": "/mascot/Elephant_Ivory_Coast_football_ma\u2026_202606031146.jpeg",
  "Curaçao": "/mascot/Flamingo_mascot_wearing_jersey_202606031146.jpeg",
  "Cabo Verde": "/mascot/Blue_marlin_football_mascot_202606031146.jpeg",
  "Türkiye": "/mascot/Wolf_mascot_wearing_Turkey_jersey_202606031146.jpeg",
  "Qatar": "/mascot/Camel_Saudi_Arabia_football_mascot_202606031146.jpeg",
  "Senegal": "/mascot/Atlas_lion_Morocco_mascot_202606031146.jpeg",
  "Iraq": "/mascot/Funko_Pop_falcon_Tunisia_mascot_202606031146.jpeg",
  "Congo DR": "/mascot/African_lion_football_mascot_202606031146.jpeg",
  "Czechia": "/mascot/Lion_mascot_wearing_jersey_202606031146.jpeg",
};

const TEAM_COLORS: Record<string, [string, string]> = {
  "USA": ["#002868","#BF0A30"], "Mexico": ["#006847","#CE1126"], "Canada": ["#FF0000","#FFFFFF"],
  "Ecuador": ["#FFD100","#003580"], "Argentina": ["#74ACDF","#FFFFFF"], "Brazil": ["#009C3B","#FFDF00"],
  "Colombia": ["#FCD116","#003087"], "Paraguay": ["#D52B1E","#FFFFFF"], "Uruguay": ["#5EB6E4","#FFFFFF"],
  "Panama": ["#DA121A","#003580"], "Haiti": ["#00209F","#D21034"], "France": ["#003189","#ED2939"],
  "Germany": ["#000000","#DD0000"], "Portugal": ["#006600","#FF0000"], "Belgium": ["#000000","#EF3340"],
  "Spain": ["#AA151B","#F1BF00"], "Netherlands": ["#FF6600","#FFFFFF"], "Croatia": ["#FF0000","#FFFFFF"],
  "Austria": ["#ED2939","#FFFFFF"], "England": ["#FFFFFF","#CF081F"], "Switzerland": ["#FF0000","#FFFFFF"],
  "Norway": ["#EF2B2D","#003087"], "Bosnia & Herzegovina": ["#003DA5","#FFCD00"],
  "Scotland": ["#003DA5","#FFFFFF"], "Morocco": ["#C1272D","#006233"], "Egypt": ["#CE1126","#FFFFFF"],
  "South Africa": ["#007A4D","#FFB612"], "Saudi Arabia": ["#006C35","#FFFFFF"],
  "IR Iran": ["#239F40","#FFFFFF"], "Uzbekistan": ["#1EB53A","#FFFFFF"], "Japan": ["#BC002D","#FFFFFF"],
  "Korea Republic": ["#003087","#CD2E3A"], "Australia": ["#003087","#FFD700"],
  "New Zealand": ["#000000","#FFFFFF"], "Algeria": ["#006233","#D21034"], "Tunisia": ["#E70013","#FFFFFF"],
  "Ghana": ["#006B3F","#FCD116"], "Sweden": ["#006AA7","#FECC02"], "Côte d'Ivoire": ["#F77F00","#009A44"],
  "Curaçao": ["#002B7F","#F9E300"], "Cabo Verde": ["#003893","#CF2027"], "Türkiye": ["#E30A17","#FFFFFF"],
  "Qatar": ["#8D1B3D","#FFFFFF"], "Senegal": ["#00853F","#FDEF42"], "Iraq": ["#CE1126","#FFFFFF"],
  "Congo DR": ["#007FFF","#F7D618"], "Czechia": ["#D7141A","#003DA5"],
};

function formatDate(dateIST: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric",
  }).format(new Date(dateIST));
}

function formatTime(dateIST: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true,
  }).format(new Date(dateIST));
}

function isCompleted(f: Fixture) {
  return new Date(f.dateIST).getTime() < Date.now() - 2 * 60 * 60 * 1000;
}

function NextMatch({ fix, accent }: { fix: Fixture; accent: string }) {
  const countdown = useCountdown(fix.dateIST);
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-md">
      <div className="text-[0.6rem] uppercase tracking-widest text-white/40 mb-3">Next Match</div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center">
        <div><div className="text-3xl">{TEAM_FLAGS[fix.home] ?? "🏳"}</div><div className="mt-1 text-xs font-semibold text-white/80">{fix.home}</div></div>
        <div className="text-white/30 text-xs font-bold">VS</div>
        <div><div className="text-3xl">{TEAM_FLAGS[fix.away] ?? "🏳"}</div><div className="mt-1 text-xs font-semibold text-white/80">{fix.away}</div></div>
      </div>
      <div className="mt-3 text-center text-xs text-white/40">{formatDate(fix.dateIST)} · {formatTime(fix.dateIST)} IST</div>
      <div className="mt-1 text-center text-xs font-semibold" style={{ color: accent }}>{fix.venue}</div>
      {countdown && <div className="mt-2 text-center text-sm font-bold" style={{ color: accent }}>{countdown}</div>}
    </div>
  );
}

function PastResult({ fix, team }: { fix: Fixture; team: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md flex items-center gap-3">
      <div className="flex-1 text-xs text-white/70 min-w-0 truncate">
        {TEAM_FLAGS[fix.home] ?? "🏳"} {fix.home} <span className="font-bold text-white mx-1">vs</span> {fix.away} {TEAM_FLAGS[fix.away] ?? "🏳"}
      </div>
      <div className="text-[0.6rem] text-white/30 shrink-0">{formatDate(fix.dateIST)}</div>
    </div>
  );
}

export default function MyTeamPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [accent, setAccent] = useState("#00bfa6");
  const [search, setSearch] = useState("");
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set(["Group A"]));
  const [selectorOpen, setSelectorOpen] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("wc-selected-team");
    if (saved) {
      setSelected(saved);
      const colors = TEAM_COLORS[saved] ?? ["#00bfa6", "#ffffff"];
      setAccent(colors[0]);
      setSelectorOpen(false);
    }
  }, []);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:0;pointer-events:none;";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cursorImg = new Image();
    cursorImg.src = "/cursor/football-cursor.cur";
    const cursorSize = 10;

    const sparks = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      alpha: Math.random(),
      alphaDir: Math.random() > 0.5 ? 1 : -1,
      speed: Math.random() * 0.3 + 0.1,
    }));

    let raf: number;
    let mounted = true;

    function draw() {
      if (!mounted) return;
      ctx!.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of sparks) {
        ctx!.globalAlpha = s.alpha;
        if (cursorImg.complete) {
          ctx!.drawImage(cursorImg, s.x - cursorSize / 2, s.y - cursorSize / 2, cursorSize, cursorSize);
        } else {
          ctx!.beginPath();
          ctx!.arc(s.x, s.y, 3, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(255,255,255,${s.alpha})`;
          ctx!.fill();
        }
        s.y -= s.speed;
        s.alpha += s.alphaDir * 0.008;
        if (s.alpha > 1) s.alphaDir = -1;
        if (s.alpha < 0) s.alphaDir = 1;
        if (s.y < -10) s.y = canvas.height + 10;
      }
      ctx!.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
      if (canvas.parentNode === document.body) {
        document.body.removeChild(canvas);
      }
    };
  }, []);

  function selectTeam(name: string) {
    setSelected(name);
    const colors = TEAM_COLORS[name] ?? ["#00bfa6", "#ffffff"];
    setAccent(colors[0]);
    localStorage.setItem("wc-selected-team", name);
    window.dispatchEvent(new Event("storage"));
    localStorage.setItem("wc-theme-colors", JSON.stringify(colors));
    document.documentElement.style.setProperty("--accent-1", colors[0]);
    document.documentElement.style.setProperty("--accent-2", colors[1]);
    setSelectorOpen(false);
  }

  function toggleGroup(g: string) {
    setOpenGroups(prev => {
      const next = new Set(prev);
      next.has(g) ? next.delete(g) : next.add(g);
      return next;
    });
  }

  const filteredGroups = useMemo(() => {
    if (!search.trim()) return STATIC_GROUPS;
    const q = search.toLowerCase();
    return STATIC_GROUPS
      .map(g => ({ ...g, teams: g.teams.filter(t => t.name.toLowerCase().includes(q)) }))
      .filter(g => g.teams.length > 0);
  }, [search]);

  const { nextMatch, pastMatches } = useMemo(() => {
    if (!selected) return { nextMatch: null, pastMatches: [] };
    const all = STATIC_FIXTURES.filter(f => f.home === selected || f.away === selected);
    const next = all.filter(f => !isCompleted(f)).sort((a, b) => new Date(a.dateIST).getTime() - new Date(b.dateIST).getTime())[0] ?? null;
    const past = all.filter(isCompleted).sort((a, b) => new Date(b.dateIST).getTime() - new Date(a.dateIST).getTime());
    return { nextMatch: next, pastMatches: past };
  }, [selected]);

  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      <PageFrame eyebrow="Favourite Nation" title="MY TEAM">
        <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <div>
              <div className="text-sm font-bold uppercase tracking-[0.22em] text-white">FAV TEAM</div>
              <div className="text-xs text-white/40 mt-0.5">Pick your side</div>
            </div>
            {selected && (
              <div className="flex items-center gap-3">
                <span className="text-lg">{TEAM_FLAGS[selected] ?? "🏳"}</span>
                <span className="text-sm font-semibold text-white/80">{selected}</span>
                <button
                  onClick={() => setSelectorOpen(o => !o)}
                  className="rounded-full border border-white/15 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-white/50 hover:text-white hover:border-white/30 transition-colors"
                >
                  {selectorOpen ? "Close" : "Change"}
                </button>
              </div>
            )}
          </div>

          {(selectorOpen || !selected) && (
            <div className="p-4">
              <input
                type="text"
                placeholder="Search nation..."
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  if (e.target.value.trim()) setOpenGroups(new Set(STATIC_GROUPS.map(g => g.group)));
                }}
                className="mb-4 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-white/25 transition-colors"
              />
              <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                {filteredGroups.map(group => {
                  const open = openGroups.has(group.group) || !!search.trim();
                  return (
                    <div key={group.group} className="rounded-lg border border-white/8 overflow-hidden">
                      <button
                        onClick={() => toggleGroup(group.group)}
                        className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors"
                      >
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">{group.group}</span>
                        <span className="text-white/30 text-sm">{open ? "−" : "+"}</span>
                      </button>
                      {open && (
                        <div className="grid grid-cols-4 gap-2 px-3 pb-3">
                          {group.teams.map(team => {
                            const isSel = selected === team.name;
                            return (
                              <button
                                key={team.name}
                                onClick={() => selectTeam(team.name)}
                                className="rounded-lg border p-2 flex flex-col items-center gap-1 transition-all hover:scale-105"
                                style={isSel
                                  ? { borderColor: accent, backgroundColor: `${accent}20` }
                                  : { borderColor: "rgba(255,255,255,0.07)", backgroundColor: "rgba(255,255,255,0.03)" }}
                              >
                                <span className="text-2xl">{team.flag}</span>
                                <span className="text-[0.6rem] font-semibold text-center text-white/60 leading-tight line-clamp-2">{team.name}</span>
                                {isSel && <span className="text-[0.5rem] font-bold" style={{ color: accent }}>✓</span>}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {selected && (
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={MASCOT[selected] ?? ""}
                  alt={selected}
                  className="h-48 w-48 rounded-2xl object-cover shadow-2xl"
                  style={{ animation: "mascotFloat 3.2s ease-in-out infinite", border: `2px solid ${accent}` }}
                  onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                />
              </div>
              <div className="flex-1 space-y-4 w-full">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-4xl">{TEAM_FLAGS[selected] ?? "🏳"}</span>
                  <h2 className="text-2xl font-black uppercase text-white">{selected}</h2>
                </div>
                {nextMatch ? <NextMatch fix={nextMatch} accent={accent} /> : (
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-white/30 text-center">No upcoming matches</div>
                )}
              </div>
            </div>
            {pastMatches.length > 0 && (
              <div className="space-y-2">
                <div className="text-[0.6rem] uppercase tracking-widest text-white/40 mb-2">Past Results</div>
                {pastMatches.map(f => <PastResult key={f.id} fix={f} team={selected} />)}
              </div>
            )}
          </div>
        )}

        {!selected && (
          <div className="text-center py-10 text-white/30 text-sm">Select a team above to see their schedule and mascot.</div>
        )}

        <DreamTeam />
      </PageFrame>
    </div>
  );
}