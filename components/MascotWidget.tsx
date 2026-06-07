"use client";
 
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { STATIC_FIXTURES } from "@/lib/data/world-cup-48";
import { apiFootball, worldCupEndpoint, TopScorer } from "@/components/worldcupApi";
import { WC_LEAGUE_ID } from "@/lib/constants";
 
export const MASCOT: Record<string, string> = {
  "USA": "/mascot/Bald_eagle_USA_mascot_202606031146.jpeg",
  "Mexico": "/mascot/Jaguar_Mexico_football_mascot_202606031146.jpeg",
  "Canada": "/mascot/Moose_Canada_football_mascot_jersey_202606031146.jpeg",
  "Ecuador": "/mascot/Flamingo_mascot_wearing_jersey_202606031146.jpeg",
  "Argentina": "/mascot/Jaguar_Argentina_football_mascot_202606031146.jpeg",
  "Chile": "/mascot/Puma_football_mascot_white_jersey_202606031146.jpeg",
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
  "Jordan": "/mascot/Eagle_mascot_wearing_Austria_jersey_202606031146.jpeg",
  "Senegal": "/mascot/Atlas_lion_Morocco_mascot_202606031146.jpeg",
  "Iraq": "/mascot/Funko_Pop_falcon_Tunisia_mascot_202606031146.jpeg",
  "Congo DR": "/mascot/African_lion_football_mascot_202606031146.jpeg",
  "Czechia": "/mascot/Lion_mascot_wearing_jersey_202606031146.jpeg",
};
 
type AnimClass = "mascot-float" | "mascot-walk" | "mascot-celebrate" | "mascot-sad" | "mascot-scared";
 
function todayIST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
 
function toISTDate(utc: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(utc));
}
 
export default function MascotWidget() {
  const pathname = usePathname();
  const [team, setTeam] = useState<string | null>(null);
  const [anim, setAnim] = useState<AnimClass>("mascot-float");
  const [message, setMessage] = useState("");
  const [showBubble, setShowBubble] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
 
  useEffect(() => {
    setTeam(localStorage.getItem("wc-selected-team"));
    const onStorage = () => setTeam(localStorage.getItem("wc-selected-team"));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
 
  useEffect(() => {
    if (!team) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setMessage("");
    setAnim("mascot-float");
 
    if (pathname === "/") {
      setAnim("mascot-float");
      const today = todayIST();
      const hasMatch = STATIC_FIXTURES.some(
        f => toISTDate(f.dateIST) === today &&
          (f.home === team || f.away === team)
      );
      setMessage(hasMatch ? "Innu nammal pokkum ⚽🔥" : "No match today… even champions need rest");
    }
 
    else if (pathname === "/schedule" || pathname === "/standings") {
      setAnim("mascot-walk");
      setMessage("");
    }
 
    else if (pathname === "/predictions") {
      setAnim("mascot-float");
      setMessage("Trust your spider tingle 🕷️");
    }
 
    else if (pathname === "/live") {
      const pollLive = async () => {
        try {
          type LiveFixture = {
            fixture: { id: number };
            teams: { home: { name?: string }; away: { name?: string } };
            goals: { home: number | null; away: number | null };
            events?: Array<{ type?: string; team?: { name?: string } }>;
          };
          const data = await apiFootball<LiveFixture[]>(
            worldCupEndpoint("/fixtures", { league: WC_LEAGUE_ID, season: 2026, live: "all" })
          );
          const teamMatch = Array.isArray(data)
            ? data.find(f => f.teams.home.name === team || f.teams.away.name === team)
            : null;
 
          if (!teamMatch) { setAnim("mascot-float"); setMessage(""); return; }
 
          const isHome = teamMatch.teams.home.name === team;
          const myGoals = isHome ? (teamMatch.goals.home ?? 0) : (teamMatch.goals.away ?? 0);
          const theirGoals = isHome ? (teamMatch.goals.away ?? 0) : (teamMatch.goals.home ?? 0);
 
          const lastGoal = [...(teamMatch.events ?? [])].reverse().find(e => e.type === "Goal");
          if (lastGoal?.team?.name === team) {
            setAnim("mascot-celebrate");
          } else if (lastGoal && lastGoal.team?.name !== team) {
            setAnim("mascot-sad");
          } else if (myGoals === theirGoals) {
            setAnim("mascot-scared");
          } else {
            setAnim("mascot-float");
          }
          setMessage("");
        } catch { /* silent */ }
      };
      pollLive();
      intervalRef.current = setInterval(pollLive, 30_000);
    }
 
    else if (pathname === "/stats") {
      setAnim("mascot-float");
      apiFootball<TopScorer[]>(worldCupEndpoint("/players/topscorers"))
        .then(data => {
          if (!Array.isArray(data)) return;
          const found = data.some(s => s.statistics?.[0]?.team?.name === team);
          setMessage(found ? "OUR HERO 🌟" : "Nothing");
        })
        .catch(() => setMessage(""));
    }
 
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [pathname, team]);
 
  useEffect(() => {
    setShowBubble(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setShowBubble(false), 10000);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [pathname]);
 
  if (pathname === "/myteam") return null;
 
  const src = team ? MASCOT[team] ?? null : null;
 
  return (
    <div
      style={{
        position: "fixed",
        bottom: "16px",
        right: "16px",
        zIndex: 999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.5rem",
        pointerEvents: "none",
      }}
    >
      {message && (
        <div
          style={{
            opacity: showBubble ? 1 : 0,
            transition: "opacity 0.4s ease",
            background: "#ffffff",
            borderRadius: 20,
            padding: "0.35rem 0.75rem",
            fontSize: "0.65rem",
            fontWeight: 600,
            color: "#111111",
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          {message}
        </div>
      )}
 
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={team!}
          className={anim}
          width={140}
          height={140}
          style={{ width: 140, height: 140, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(255,255,255,0.15)" }}
          onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
      ) : null}
    </div>
  );
}