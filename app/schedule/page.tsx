"use client";

import { useEffect, useRef, useState } from "react";
import PageFrame from "@/components/PageFrame";
import FootballScrollBg from "@/components/FootballScrollBg";
import { STATIC_FIXTURES, TEAM_FLAGS, Fixture } from "@/lib/data/world-cup-48";
import { useCountdown } from "@/components/useCountdown";

function formatISTTime(dateIST: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(dateIST));
}

function formatISTDateHeader(dateIST: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateIST)).toUpperCase();
}

function getDateKey(dateIST: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(dateIST));
}

function ScheduleMatchCard({ fix }: { fix: Fixture }) {
  const countdown = useCountdown(fix.dateIST);
  const isUpcoming = new Date(fix.dateIST).getTime() > Date.now();

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-2xl shadow-black/20 backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-white/45">
        <span>{formatISTTime(fix.dateIST)} IST</span>
        <span className="text-white/30">{fix.stage}</span>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl">
            {TEAM_FLAGS[fix.home] ?? "🏳️"}
          </span>
          <span className="w-full truncate text-sm font-semibold text-white/88">{fix.home}</span>
        </div>
        <div className="min-w-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/36">vs</span>
        </div>
        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl">
            {TEAM_FLAGS[fix.away] ?? "🏳️"}
          </span>
          <span className="w-full truncate text-sm font-semibold text-white/88">{fix.away}</span>
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/10 pt-3 text-xs text-white/52">
        <span className="min-w-0 truncate">{fix.venue}, {fix.city}</span>
        {isUpcoming && countdown
          ? <span className="shrink-0 font-semibold text-[#00bfa6]">{countdown}</span>
          : null}
      </div>
    </div>
  );
}

export default function SchedulePage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const grouped = STATIC_FIXTURES.reduce<Record<string, Fixture[]>>((acc, fix) => {
    const key = getDateKey(fix.dateIST);
    if (!acc[key]) acc[key] = [];
    acc[key].push(fix);
    return acc;
  }, {});

  const sortedDates = Object.keys(grouped).sort();

  return (
    <div ref={scrollRef} className="min-h-screen">
      <FootballScrollBg scrollRef={scrollRef} />
      <div className="fixed bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-[#050505] to-transparent pointer-events-none z-40" />
      <PageFrame eyebrow="World Cup 2026" title="Schedule">
        <div className="space-y-10">
          {sortedDates.map((dateKey) => (
            <section key={dateKey}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 border-b border-white/10 pb-2">
                {formatISTDateHeader(grouped[dateKey][0].dateIST)}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {grouped[dateKey].map((fix) => (
                  <ScheduleMatchCard key={fix.id} fix={fix} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </PageFrame>
    </div>
  );
}