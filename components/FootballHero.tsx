"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCountdownDetailed } from "@/components/useCountdown";
import { STATIC_FIXTURES, TEAM_FLAGS } from "@/lib/data/world-cup-48";

const FRAME_COUNT = 182;
const BACKGROUND = "#050505";

const frameSrc = (index: number) => {
  const fileNumber = String(index + 1).padStart(3, "0");
  return `/football/ezgif-frame-${fileNumber}.jpg`;
};

type StoryBeat = {
  align: "center" | "left" | "right";
  eyebrow: string;
  title: string;
  copy: string;
  range: [number, number];
  href?: string;
};

type SmoothProgress = ReturnType<typeof useSpring>;

const beats: StoryBeat[] = [
  {
    align: "center",
    eyebrow: "Awakening",
    title: "WORLD CUP 2026",
    copy: "Every legend begins in silence.",
    range: [0, 0.12]
  },
  {
    align: "center",
    eyebrow: "Match Schedule",
    title: "SCHEDULE",
    copy: "All 104 matches. Every kickoff time in IST.",
    range: [0.13, 0.25],
    href: "/schedule"
  },
  {
    align: "center",
    eyebrow: "Live Action",
    title: "LIVE",
    copy: "Real-time scores. Every goal as it happens.",
    range: [0.26, 0.38],
    href: "/live"
  },
  {
    align: "center",
    eyebrow: "Group Tables",
    title: "STANDINGS",
    copy: "Track every team across all 12 groups.",
    range: [0.39, 0.51],
    href: "/standings"
  },
  {
    align: "center",
    eyebrow: "Fan Picks",
    title: "PREDICTIONS",
    copy: "Vote. Compete. Prove you know football.",
    range: [0.52, 0.64],
    href: "/predictions"
  },
  {
    align: "center",
    eyebrow: "Your Side",
    title: "MY TEAM",
    copy: "Pick your nation. Follow every match.",
    range: [0.65, 0.77],
    href: "/myteam"
  },
  {
    align: "center",
    eyebrow: "Numbers Game",
    title: "STATS",
    copy: "Golden Boot race. Player stats. Top performers.",
    range: [0.78, 0.90],
    href: "/stats"
  },
  {
    align: "center",
    eyebrow: "",
    title: "",
    copy: "",
    range: [0.88, 1.0]
  },
];

const OPENING_MATCH = "2026-06-11T00:00:00Z";

function HeroCountdown() {
  const isBefore = new Date().getTime() < new Date(OPENING_MATCH).getTime();
  const { days, hours, minutes, seconds } = useCountdownDetailed(isBefore ? OPENING_MATCH : undefined);
  if (!isBefore) return null;
  return (
    <div className="mt-8 flex justify-center gap-4">
      {([["Days", days], ["Hrs", hours], ["Min", minutes], ["Sec", seconds]] as [string, number][]).map(([label, val]) => (
        <div key={label} className="flex flex-col items-center">
          <div className="text-3xl font-extrabold tabular-nums text-white w-14 h-14 flex items-center justify-center rounded-xl bg-white/8 border border-white/10">
            {String(val).padStart(2, "0")}
          </div>
          <span className="mt-1 text-[0.6rem] uppercase tracking-widest text-white/40">{label}</span>
        </div>
      ))}
    </div>
  );
}

function StoryText({ beat, progress }: { beat: StoryBeat; progress: SmoothProgress }) {
  const router = useRouter();
  const [start, end] = beat.range;
  const entryStart = start === 0 ? 0 : start;
  const opacity = useTransform(
    progress,
    start === 0 ? [0, end - 0.1, end] : [entryStart, start + 0.1, end - 0.1, end],
    start === 0 ? [1, 1, 0] : [0, 1, 1, 0]
  );
  const y = useTransform(
    progress,
    start === 0 ? [0, end - 0.1, end] : [entryStart, start + 0.1, end - 0.1, end],
    start === 0 ? [0, 0, -20] : [20, 0, 0, -20]
  );

  const alignment = {
    center: "mx-auto max-w-[min(92vw,1040px)] text-center items-center",
    left: "mr-auto max-w-[min(86vw,680px)] text-left items-start",
    right: "ml-auto max-w-[min(86vw,700px)] text-right items-end"
  }[beat.align];

  const href = beat.href;

  const titleStyles = {
    WebkitTextStroke: "2px white" as const,
    paintOrder: "stroke fill" as const,
    textShadow: "0 0 30px rgba(0,0,0,0.9), 0 2px 8px rgba(0,0,0,1), 0 0 60px rgba(0,0,0,0.8)",
  };

  return (
    <motion.section
      style={{ opacity, y, pointerEvents: "none" }}
      className={`absolute inset-0 z-20 flex flex-col justify-center px-5 md:px-16 lg:px-24 ${alignment}`}
    >
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.34em] text-white/45 md:text-sm">
        {beat.eyebrow}
      </p>

      {href ? (
        <button
          style={{ pointerEvents: "auto", display: "inline-block", background: "none", border: "none", cursor: "pointer", padding: 0 }}
          onClick={(e) => {
            e.stopPropagation();
            router.push(href);
          }}
        >
          <h1
            className="max-w-full text-balance text-6xl font-black uppercase leading-[0.88] tracking-normal text-white sm:text-7xl md:text-9xl transition-opacity duration-200 hover:opacity-70"
            style={titleStyles}
          >
            {beat.title}
          </h1>
        </button>
      ) : (
        <h1
          className="max-w-full text-balance text-6xl font-black uppercase leading-[0.88] tracking-normal text-white sm:text-7xl md:text-9xl"
          style={titleStyles}
        >
          {beat.title}
        </h1>
      )}

      <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-white/60 md:mt-8 md:text-xl">
        {beat.copy}
      </p>
      {beat.title === "WORLD CUP 2026" && <HeroCountdown />}
    </motion.section>
  );
}

function EndSection({ progress }: { progress: SmoothProgress }) {
  const opacity = useTransform(progress, [0.88, 0.95], [0, 1]);
  const y = useTransform(progress, [0.88, 0.95], [40, 0]);
  const nextMatch = STATIC_FIXTURES[0];

  return (
    <motion.section
      style={{ opacity, y }}
      className="pointer-events-auto absolute inset-0 z-20 flex flex-col justify-center items-center px-5 md:px-16 lg:px-24"
    >
      <div className="max-w-2xl w-full">
        <h2 className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-white/50 mb-6">Next Match</h2>
        <div className="rounded-xl border border-white/10 bg-black/80 p-8 mb-6">
          <div className="text-center text-sm text-white/40 truncate mb-4">{nextMatch?.venue}</div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex flex-col items-center gap-2 flex-1">
              <span className="text-4xl">{TEAM_FLAGS[nextMatch?.home] ?? "🏳"}</span>
              <span className="text-center text-white/70">{nextMatch?.home}</span>
            </div>
            <span className="text-white/30 text-xl font-bold">VS</span>
            <div className="flex flex-col items-center gap-2 flex-1">
              <span className="text-4xl">{TEAM_FLAGS[nextMatch?.away] ?? "🏳"}</span>
              <span className="text-center text-white/70">{nextMatch?.away}</span>
            </div>
          </div>
          <div className="text-center text-sm text-white/60">{nextMatch?.city} · {nextMatch?.venue}</div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[["Total Goals", "0"], ["Matches Played", "0"], ["Remaining", "104"]].map(([label, val]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-black/80 p-4 text-center">
              <div className="text-2xl font-bold text-white">{val}</div>
              <div className="mt-1 text-[0.6rem] uppercase tracking-widest text-white/40">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function AtmosphereParticle({ index, progress }: { index: number; progress: SmoothProgress }) {
  const opacity = useTransform(progress, [0, 0.18, 0.6, 1], [0.08, 0.45, 0.18, 0.34]);
  const y = useTransform(progress, [0, 1], [index % 2 === 0 ? 14 : -8, index % 2 === 0 ? -34 : 26]);

  return (
    <motion.span
      className="absolute h-px w-px rounded-full bg-white/45 shadow-[0_0_18px_rgba(255,255,255,0.35)]"
      style={{
        left: `${8 + ((index * 37) % 86)}%`,
        top: `${12 + ((index * 19) % 72)}%`,
        opacity,
        y
      }}
    />
  );
}

export default function FootballHero() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number | null>(null);
  const currentFrameRef = useRef(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const router = useRouter();

  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const image = framesRef.current[frameIndex];
    if (!canvas || !image || !image.complete || image.naturalWidth === 0) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(rect.width * dpr));
    const height = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, width, height);
    const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    const x = (width - drawWidth) / 2;
    const y = (height - drawHeight) / 2;
    ctx.drawImage(image, x, y, drawWidth, drawHeight);
  }, []);

  const scheduleDraw = useCallback((frameIndex: number) => {
    currentFrameRef.current = frameIndex;
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      drawFrame(currentFrameRef.current);
    });
  }, [drawFrame]);

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const images: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i += 1) {
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(i);
      const markLoaded = () => {
        if (cancelled) return;
        loaded += 1;
        setLoadProgress(Math.round((loaded / FRAME_COUNT) * 100));
        if (loaded === FRAME_COUNT) {
          framesRef.current = images;
          setIsLoaded(true);
          scheduleDraw(0);
        }
      };
      img.onload = markLoaded;
      img.onerror = markLoaded;
      images.push(img);
    }
    return () => {
      cancelled = true;
      images.forEach((img) => { img.onload = null; img.onerror = null; });
    };
  }, [scheduleDraw]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!isLoaded) return;
    const clamped = Math.min(1, Math.max(0, latest));
    scheduleDraw(Math.floor(clamped * (FRAME_COUNT - 1)));
  });

  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (v: number) => {
      const active = beats.find(b => b.href && v >= b.range[0] && v <= b.range[1]);
      setActiveHref(active?.href || null);
    });
    return unsubscribe;
  }, [smoothProgress]);

  useEffect(() => {
    if (!isLoaded) return;
    const onResize = () => scheduleDraw(currentFrameRef.current);
    window.addEventListener("resize", onResize, { passive: true });
    scheduleDraw(currentFrameRef.current);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isLoaded, scheduleDraw]);

  const particles = useMemo(() => Array.from({ length: 22 }, (_, index) => index), []);

  return (
    <>
      <div ref={wrapperRef} className="relative h-[1200vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full bg-[#050505]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.12),transparent_23%),linear-gradient(180deg,rgba(5,5,5,0.08),rgba(5,5,5,0.36)_72%,#050505)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-36 bg-[linear-gradient(180deg,#050505,rgba(5,5,5,0))]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-[linear-gradient(0deg,#050505,rgba(5,5,5,0))]" />
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {particles.map((item) => (
            <AtmosphereParticle key={item} index={item} progress={smoothProgress} />
          ))}
        </div>
        {beats.map((beat) => (
          <StoryText key={beat.title || `final-${beat.range[0]}`} beat={beat} progress={smoothProgress} />
        ))}
        <EndSection progress={smoothProgress} />
        <motion.div
          style={{ opacity: scrollIndicatorOpacity }}
          className="pointer-events-none absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.32em] text-white/45"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 8, 0], opacity: [0.28, 0.9, 0.28] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-12 w-px bg-gradient-to-b from-white/0 via-white/60 to-white/0"
          />
        </motion.div>
        <motion.div
          initial={false}
          animate={{ opacity: isLoaded ? 0 : 1, pointerEvents: isLoaded ? "none" : "auto" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-50 flex items-center justify-center bg-[#050505]"
        >
          <div className="flex w-[min(82vw,340px)] flex-col items-center gap-6 text-white/70">
            <div className="h-10 w-10 rounded-full border border-white/15 border-t-white/70" style={{ animation: "spin 1s linear infinite" }} />
            <div className="w-full">
              <div className="mb-3 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.32em]">
                <span>Loading Sequence</span>
                <span>{loadProgress}%</span>
              </div>
              <div className="h-px w-full overflow-hidden bg-white/10">
                <div className="h-full bg-white/70 transition-[width] duration-300 ease-out" style={{ width: `${loadProgress}%` }} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>

    {/* Navigation overlay — outside scroll wrapper */}
    {activeHref && (
      <button
        className="fixed inset-0 z-50 bg-transparent cursor-pointer"
        onClick={() => {
          window.location.href = activeHref;
        }}
        aria-hidden="true"
        style={{ pointerEvents: 'auto' }}
      />
    )}
    </>
  );
}