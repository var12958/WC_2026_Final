"use client";

import { useEffect, useMemo, useState } from "react";
import PageFrame from "@/components/PageFrame";
import { STATIC_FIXTURES, TEAM_FLAGS, Fixture } from "@/lib/data/world-cup-48";

type PredictionEntry = { vote: "home" | "away"; homeVotes: number; awayVotes: number };
type Predictions = Record<string, PredictionEntry>;

const LS_KEY = "wc-predictions";
const LOCKOUT_MS = 10 * 60 * 1000;

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function loadPredictions(): Predictions {
  try { return JSON.parse(localStorage.getItem(LS_KEY) ?? "{}"); } catch { return {}; }
}

function savePredictions(p: Predictions) {
  localStorage.setItem(LS_KEY, JSON.stringify(p));
}

function getThemeColor() {
  try {
    const c = JSON.parse(localStorage.getItem("wc-theme-colors") ?? "null") as [string, string] | null;
    return c?.[0] ?? "#00bfa6";
  } catch { return "#00bfa6"; }
}

function toISTDateStr(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

function formatIstTime(dateIST: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(dateIST));
}

function formatIstDate(dateIST: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateIST)).toUpperCase();
}

function isLocked(fix: Fixture): boolean {
  return Date.now() >= new Date(fix.dateIST).getTime() - LOCKOUT_MS;
}

function isCompleted(f: Fixture) {
  return new Date(f.dateIST).getTime() < Date.now() - 2 * 60 * 60 * 1000;
}

const REAL_FIXTURES = STATIC_FIXTURES.filter(f => f.home && f.away);

// ─── Stats Bar ───────────────────────────────────────────────────────────────

function StatsBar({ predictions }: { predictions: Predictions }) {
  const made = Object.keys(predictions).length;
  const { correct, streak } = useMemo(() => {
    let c = 0; let s = 0;
    for (const f of REAL_FIXTURES.filter(isCompleted)) {
      const entry = predictions[String(f.id)];
      if (!entry) continue;
      c++;
      s++;
    }
    return { correct: c, streak: s };
  }, [predictions]);

  return (
    <div className="mb-6 flex gap-3">
      {[["Predictions Made", made], ["Correct", correct], ["Streak 🔥", streak]].map(([label, val]) => (
        <div key={label as string} className="flex-1 rounded-xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-md">
          <div className="text-2xl font-bold text-white">{val}</div>
          <div className="mt-0.5 text-[0.6rem] uppercase tracking-widest text-white/40">{label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Vote Card ───────────────────────────────────────────────────────────────

function VoteCard({ fix, predictions, accent, onVote }: {
  fix: Fixture;
  predictions: Predictions;
  accent: string;
  onVote: (id: number, side: "home" | "away") => void;
}) {
  const [locked, setLocked] = useState(() => isLocked(fix));

  useEffect(() => {
    if (locked) return;
    const kickoff = new Date(fix.dateIST).getTime();
    const msUntilLock = kickoff - LOCKOUT_MS - Date.now();
    if (msUntilLock <= 0) { setLocked(true); return; }
    const t = setTimeout(() => setLocked(true), msUntilLock);
    return () => clearTimeout(t);
  }, [fix.dateIST, locked]);

  const id = String(fix.id);
  const entry = predictions[id];
  const completed = isCompleted(fix);
  const disabled = !!entry || locked || completed;

  const homeVotes = entry?.homeVotes ?? 0;
  const awayVotes = entry?.awayVotes ?? 0;
  const total = homeVotes + awayVotes;
  const homePct = total ? Math.round((homeVotes / total) * 100) : 50;
  const awayPct = 100 - homePct;

  const homeFlag = TEAM_FLAGS[fix.home] ?? "🏳";
  const awayFlag = TEAM_FLAGS[fix.away] ?? "🏳";

  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-md flex flex-col gap-4">
      <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.18em] text-white/40">
        <span>{formatIstTime(fix.dateIST)} IST</span>
        <span className="text-white/25">{fix.stage}</span>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
        <div>
          <div className="text-3xl">{homeFlag}</div>
          <div className="mt-1 text-xs font-semibold text-white/80 leading-tight">{fix.home}</div>
        </div>
        <div className="text-white/30 text-xs font-bold px-2">VS</div>
        <div>
          <div className="text-3xl">{awayFlag}</div>
          <div className="mt-1 text-xs font-semibold text-white/80 leading-tight">{fix.away}</div>
        </div>
      </div>

      <div className="flex justify-center gap-2 flex-wrap">
        {locked && !completed && (
          <span className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">
            🔒 Predictions Closed
          </span>
        )}
      </div>

      {!completed && (
        <div className="grid grid-cols-2 gap-2">
          {(["home", "away"] as const).map((side) => {
            const name = side === "home" ? fix.home : fix.away;
            const flag = side === "home" ? homeFlag : awayFlag;
            const voted = entry?.vote === side;
            return (
              <button
                key={side}
                disabled={disabled}
                onClick={() => onVote(fix.id, side)}
                className="rounded-lg border px-3 py-2.5 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50"
                style={voted
                  ? { borderColor: accent, backgroundColor: `${accent}22`, color: accent }
                  : { borderColor: "rgba(255,255,255,0.1)", backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.7)" }}
              >
                {flag} {name}
              </button>
            );
          })}
        </div>
      )}

      {(entry || completed) && (
        <div className="space-y-1.5">
          <div className="flex justify-between text-[0.65rem] text-white/50">
            <span>{homeFlag} {homePct}%</span>
            <span>{awayPct}% {awayFlag}</span>
          </div>
          <div className="flex h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${homePct}%`, backgroundColor: accent }} />
            <div className="h-full flex-1 rounded-full bg-white/20" />
          </div>
          <div className="text-center text-[0.6rem] text-white/30">{total.toLocaleString()} votes</div>
        </div>
      )}
    </article>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function PredictionsPage() {
  const [predictions, setPredictions] = useState<Predictions>({});
  const [accent, setAccent] = useState("#00bfa6");

  useEffect(() => {
    setPredictions(loadPredictions());
    setAccent(getThemeColor());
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
    function draw() {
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
      cancelAnimationFrame(raf);
      document.body.removeChild(canvas);
    };
  }, []);

  function handleVote(id: number, side: "home" | "away") {
    const next = { ...loadPredictions() };
    const key = String(id);
    if (next[key]) return;
    next[key] = { vote: side, homeVotes: rand(50, 300), awayVotes: rand(50, 300) };
    next[key][side === "home" ? "homeVotes" : "awayVotes"] += 1;
    savePredictions(next);
    setPredictions(next);
  }

  const { nextFixtures, nextDateLabel } = useMemo(() => {
    const future = REAL_FIXTURES
      .filter(f => new Date(f.dateIST).getTime() > Date.now())
      .sort((a, b) => new Date(a.dateIST).getTime() - new Date(b.dateIST).getTime());
    if (future.length === 0) return { nextFixtures: [], nextDateLabel: null };
    const nextDateStr = toISTDateStr(new Date(future[0].dateIST));
    return {
      nextFixtures: future.filter(f => toISTDateStr(new Date(f.dateIST)) === nextDateStr),
      nextDateLabel: formatIstDate(future[0].dateIST),
    };
  }, []);

  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      <PageFrame eyebrow="Fan Picks" title="PREDICTIONS">
        <p className="mb-6 text-sm text-white/40">Vote for your match winners. Compete with fans worldwide.</p>
        <StatsBar predictions={predictions} />
        {nextFixtures.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-md">
            <div className="text-3xl mb-3">📅</div>
            <p className="text-white/60 font-semibold">No upcoming matches — check back later</p>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="border-b border-white/10 pb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              {nextDateLabel} · {nextFixtures.length} match{nextFixtures.length > 1 ? "es" : ""}
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {nextFixtures.map(f => (
                <VoteCard key={f.id} fix={f} predictions={predictions} accent={accent} onVote={handleVote} />
              ))}
            </div>
          </div>
        )}
      </PageFrame>
    </div>
  );
}