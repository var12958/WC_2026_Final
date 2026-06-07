"use client";

import { useEffect, useState } from "react";
import MatchCard from "@/components/MatchCard";
import PageFrame from "@/components/PageFrame";
import { useCountdown } from "@/components/useCountdown";
import { MASCOT } from "@/components/MascotWidget";
import { Fixture, apiFootball, formatIstDate, formatIstTime, worldCupEndpoint } from "@/components/worldcupApi";

function EmptyLive({ next }: { next?: Fixture }) {
  const countdown = useCountdown(next?.fixture.date);
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);

  useEffect(() => {
    setSelectedTeam(localStorage.getItem("wc-selected-team"));
  }, []);

  const src = selectedTeam ? MASCOT[selectedTeam] ?? `/mascot/${selectedTeam}.png` : null;

  return (
    <div style={{
      position: "fixed", top: "50%", left: "50%",
      transform: "translate(-50%, -50%)",
      zIndex: 50, display: "flex", flexDirection: "column",
      alignItems: "center", gap: "1rem", pointerEvents: "none",
    }}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={selectedTeam ?? "mascot"}
          width={200} height={200}
          className="mascot-float"
          style={{ width: 200, height: 200, borderRadius: "50%", objectFit: "cover" }}
          onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
      )}
      <p style={{ color: "#fff", fontSize: "1.5rem", textAlign: "center", margin: 0 }}>
        No live chaos right now...
      </p>
      {next && (
        <p className="text-white/62" style={{ textAlign: "center", fontSize: "0.9rem" }}>
          Next up: {next.teams.home.name} vs {next.teams.away.name}<br />
          {formatIstDate(next.fixture.date)} · {formatIstTime(next.fixture.date)} IST
          {countdown && <> · <span style={{ color: "#00bfa6" }}>{countdown}</span></>}
        </p>
      )}
    </div>
  );
}

export default function LivePage() {
  const [live, setLive] = useState<Fixture[]>([]);
  const [next, setNext] = useState<Fixture | undefined>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        setError("");
        const liveMatches = await apiFootball<Fixture[]>(worldCupEndpoint("/fixtures", { live: "all" }));
        if (!mounted) return;
        setLive(liveMatches);

        if (liveMatches.length === 0) {
          const all = await apiFootball<Fixture[]>(worldCupEndpoint("/fixtures"));
          const upcoming = all
            .filter((match) => new Date(match.fixture.date).getTime() > Date.now())
            .sort((a, b) => new Date(a.fixture.date).getTime() - new Date(b.fixture.date).getTime())[0];
          if (mounted) setNext(upcoming);
        }
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : "Unable to load live matches.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    const poll = window.setInterval(load, 30_000);
    return () => {
      mounted = false;
      window.clearInterval(poll);
    };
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

  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      <PageFrame eyebrow="Match Center" title="Live">
        {loading ? <div className="grid gap-4 md:grid-cols-2">{Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton h-48" />)}</div> : null}
        {error ? <div className="rounded-lg border border-red-400/20 bg-red-500/10 p-5 text-red-100">{error}</div> : null}
        {!loading && !error && live.length > 0 ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{live.map((match) => <MatchCard key={match.fixture.id} match={match} />)}</div> : null}
        {!loading && !error && live.length === 0 ? <EmptyLive next={next} /> : null}
      </PageFrame>
    </div>
  );
}
