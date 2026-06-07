"use client";

import { useEffect, useState } from "react";

export function useCountdown(date?: string) {
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!date) return;

    const tick = () => {
      const diff = new Date(date).getTime() - Date.now();
      if (diff <= 0) { setLabel("Kickoff now"); return; }
      const days = Math.floor(diff / 86_400_000);
      const hours = Math.floor((diff % 86_400_000) / 3_600_000);
      const minutes = Math.floor((diff % 3_600_000) / 60_000);
      setLabel(days > 0 ? `${days}d ${hours}h ${minutes}m` : `${hours}h ${minutes}m`);
    };

    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, [date]);

  return label;
}

export function useCountdownDetailed(date?: string) {
  const [parts, setParts] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, done: false });

  useEffect(() => {
    if (!date) return;
    const tick = () => {
      const diff = new Date(date).getTime() - Date.now();
      if (diff <= 0) { setParts({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true }); return; }
      setParts({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1_000),
        done: false,
      });
    };
    tick();
    const timer = window.setInterval(tick, 1_000);
    return () => window.clearInterval(timer);
  }, [date]);

  return parts;
}
