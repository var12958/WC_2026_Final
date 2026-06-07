"use client";

import { useCallback, useEffect, useRef } from "react";
import { useScroll, useSpring, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 182;
const BACKGROUND = "#050505";
const frameSrc = (i: number) => `/football/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;

export default function FootballScrollBg({ scrollRef, style }: { scrollRef: React.RefObject<HTMLDivElement | null>; style?: React.CSSProperties }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number | null>(null);
  const currentFrameRef = useRef(0);
  const isLoadedRef = useRef(false);

  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const image = framesRef.current[frameIndex];
    if (!canvas || !image?.complete || !image.naturalWidth) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(canvas.offsetWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.offsetHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }

    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, w, h);
    const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight);
    const dw = image.naturalWidth * scale;
    const dh = image.naturalHeight * scale;
    ctx.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }, []);

  const scheduleDraw = useCallback((frameIndex: number) => {
    currentFrameRef.current = frameIndex;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      drawFrame(currentFrameRef.current);
    });
  }, [drawFrame]);

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const images: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(i);
      img.onload = img.onerror = () => {
        if (cancelled) return;
        if (++loaded === FRAME_COUNT) {
          framesRef.current = images;
          isLoadedRef.current = true;
          scheduleDraw(0);
        }
      };
      images.push(img);
    }
    return () => { cancelled = true; };
  }, [scheduleDraw]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!isLoadedRef.current) return;
    scheduleDraw(Math.floor(Math.min(1, Math.max(0, latest)) * (FRAME_COUNT - 1)));
  });

  useEffect(() => {
    const onResize = () => scheduleDraw(currentFrameRef.current);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [scheduleDraw]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 h-full w-full"
      style={{ zIndex: 0, opacity: 0.35, ...style }}
      aria-hidden="true"
    />
  );
}
