"use client";

import { useEffect, useRef } from "react";

type Beam = {
  x: number; y: number;
  vx: number; vy: number;
  radius: number;
  r: number; g: number; b: number;
  alpha: number; alphaDir: number;
};

type Streak = {
  x: number; y: number;
  len: number; angle: number;
  speed: number;
  alpha: number; alphaDir: number;
  r: number; g: number; b: number;
};

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = () => canvas.width;
    const H = () => canvas.height;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Palette: teal, cyan, indigo, white
    const palette: [number, number, number][] = [
      [0, 191, 166],   // teal
      [56, 189, 248],  // sky
      [99, 102, 241],  // indigo
      [255, 255, 255], // white
      [0, 210, 180],   // teal variant
    ];

    function rndColor(): [number, number, number] {
      return palette[Math.floor(Math.random() * palette.length)];
    }

    // Slow drifting aurora orbs
    const beams: Beam[] = Array.from({ length: 6 }, () => {
      const [r, g, b] = rndColor();
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.2,
        radius: 180 + Math.random() * 260,
        r, g, b,
        alpha: 0.04 + Math.random() * 0.07,
        alphaDir: Math.random() > 0.5 ? 1 : -1,
      };
    });

    // Light streaks
    const streaks: Streak[] = Array.from({ length: 18 }, () => {
      const [r, g, b] = rndColor();
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        len: 60 + Math.random() * 180,
        angle: Math.random() * Math.PI * 2,
        speed: 0.15 + Math.random() * 0.35,
        alpha: 0.06 + Math.random() * 0.18,
        alphaDir: Math.random() > 0.5 ? 1 : -1,
        r, g, b,
      };
    });

    let rafId: number;

    function draw() {
      const w = W(); const h = H();
      // Dark base
      ctx!.fillStyle = "#050505";
      ctx!.fillRect(0, 0, w, h);

      // Aurora orbs
      for (const b of beams) {
        const grad = ctx!.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        grad.addColorStop(0, `rgba(${b.r},${b.g},${b.b},${b.alpha})`);
        grad.addColorStop(1, `rgba(${b.r},${b.g},${b.b},0)`);
        ctx!.fillStyle = grad;
        ctx!.beginPath();
        ctx!.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx!.fill();

        b.x += b.vx; b.y += b.vy;
        if (b.x < -b.radius) b.x = w + b.radius;
        if (b.x > w + b.radius) b.x = -b.radius;
        if (b.y < -b.radius) b.y = h + b.radius;
        if (b.y > h + b.radius) b.y = -b.radius;

        b.alpha += b.alphaDir * 0.0003;
        if (b.alpha > 0.12) b.alphaDir = -1;
        if (b.alpha < 0.02) b.alphaDir = 1;
      }

      // Light streaks
      for (const s of streaks) {
        const cos = Math.cos(s.angle);
        const sin = Math.sin(s.angle);
        const x2 = s.x + cos * s.len;
        const y2 = s.y + sin * s.len;
        const grad = ctx!.createLinearGradient(s.x, s.y, x2, y2);
        grad.addColorStop(0, `rgba(${s.r},${s.g},${s.b},0)`);
        grad.addColorStop(0.5, `rgba(${s.r},${s.g},${s.b},${s.alpha})`);
        grad.addColorStop(1, `rgba(${s.r},${s.g},${s.b},0)`);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = 1.2;
        ctx!.beginPath();
        ctx!.moveTo(s.x, s.y);
        ctx!.lineTo(x2, y2);
        ctx!.stroke();

        s.x += cos * s.speed; s.y += sin * s.speed;
        if (s.x < -200) s.x = w + 200;
        if (s.x > w + 200) s.x = -200;
        if (s.y < -200) s.y = h + 200;
        if (s.y > h + 200) s.y = -200;

        s.alpha += s.alphaDir * 0.0004;
        if (s.alpha > 0.22) s.alphaDir = -1;
        if (s.alpha < 0.04) s.alphaDir = 1;
      }

      // Subtle star dots on top
      ctx!.fillStyle = "rgba(255,255,255,0.55)";
      rafId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed", top: 0, left: 0,
        width: "100vw", height: "100vh",
        zIndex: 0, pointerEvents: "none",
      }}
    />
  );
}
