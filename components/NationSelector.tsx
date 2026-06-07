"use client";

import { useState } from "react";

type Nation = { name: string; flag: string; colors: [string, string] };
type Group = { label: string; nations: Nation[] };

const GROUPS: Group[] = [
  {
    label: "Group A",
    nations: [
      { name: "Mexico", flag: "🇲🇽", colors: ["#006847", "#CE1126"] },
      { name: "USA", flag: "🇺🇸", colors: ["#B22234", "#3C3B6E"] },
      { name: "Canada", flag: "🇨🇦", colors: ["#FF0000", "#FFFFFF"] },
      { name: "Ecuador", flag: "🇪🇨", colors: ["#FFD100", "#003DA5"] }
    ]
  },
  {
    label: "Group B",
    nations: [
      { name: "Argentina", flag: "🇦🇷", colors: ["#74ACDF", "#FFFFFF"] },
      { name: "Chile", flag: "🇨🇱", colors: ["#D52B1E", "#003DA5"] },
      { name: "Bolivia", flag: "🇧🇴", colors: ["#D52B1E", "#F4E400"] },
      { name: "Peru", flag: "🇵🇪", colors: ["#D91023", "#FFFFFF"] }
    ]
  },
  {
    label: "Group C",
    nations: [
      { name: "Brazil", flag: "🇧🇷", colors: ["#009C3B", "#FFDF00"] },
      { name: "Colombia", flag: "🇨🇴", colors: ["#FCD116", "#003087"] },
      { name: "Venezuela", flag: "🇻🇪", colors: ["#CF142B", "#003DA5"] },
      { name: "Paraguay", flag: "🇵🇾", colors: ["#D52B1E", "#0038A8"] }
    ]
  },
  {
    label: "Group D",
    nations: [
      { name: "Uruguay", flag: "🇺🇾", colors: ["#75AADB", "#FFFFFF"] },
      { name: "Panama", flag: "🇵🇦", colors: ["#DA121A", "#003580"] },
      { name: "Honduras", flag: "🇭🇳", colors: ["#0073CF", "#FFFFFF"] },
      { name: "Haiti", flag: "🇭🇹", colors: ["#00209F", "#D21034"] }
    ]
  },
  {
    label: "Group E",
    nations: [
      { name: "France", flag: "🇫🇷", colors: ["#002395", "#ED2939"] },
      { name: "Germany", flag: "🇩🇪", colors: ["#000000", "#FFCE00"] },
      { name: "Portugal", flag: "🇵🇹", colors: ["#006600", "#FF0000"] },
      { name: "Belgium", flag: "🇧🇪", colors: ["#000000", "#F50100"] }
    ]
  },
  {
    label: "Group F",
    nations: [
      { name: "Spain", flag: "🇪🇸", colors: ["#AA151B", "#F1BF00"] },
      { name: "Netherlands", flag: "🇳🇱", colors: ["#AE1C28", "#FFFFFF"] },
      { name: "Croatia", flag: "🇭🇷", colors: ["#FF0000", "#0093DD"] },
      { name: "Austria", flag: "🇦🇹", colors: ["#ED2939", "#FFFFFF"] }
    ]
  },
  {
    label: "Group G",
    nations: [
      { name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", colors: ["#FFFFFF", "#CF142B"] },
      { name: "Switzerland", flag: "🇨🇭", colors: ["#FF0000", "#FFFFFF"] },
      { name: "Norway", flag: "🇳🇴", colors: ["#EF2B2D", "#003680"] },
      { name: "Bosnia & Herzegovina", flag: "🇧🇦", colors: ["#002395", "#FFCD00"] }
    ]
  },
  {
    label: "Group H",
    nations: [
      { name: "Scotland", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", colors: ["#003DA5", "#FFFFFF"] },
      { name: "Turkey", flag: "🇹🇷", colors: ["#E30A17", "#FFFFFF"] },
      { name: "Ukraine", flag: "🇺🇦", colors: ["#005BBB", "#FFD500"] },
      { name: "Albania", flag: "🇦🇱", colors: ["#E41E20", "#000000"] }
    ]
  },
  {
    label: "Group I",
    nations: [
      { name: "Morocco", flag: "🇲🇦", colors: ["#C1272D", "#006233"] },
      { name: "Egypt", flag: "🇪🇬", colors: ["#CE1126", "#FFFFFF"] },
      { name: "South Africa", flag: "🇿🇦", colors: ["#007A4D", "#FFB81C"] },
      { name: "Ivory Coast", flag: "🇨🇮", colors: ["#F77F00", "#009A44"] }
    ]
  },
  {
    label: "Group J",
    nations: [
      { name: "Saudi Arabia", flag: "🇸🇦", colors: ["#006C35", "#FFFFFF"] },
      { name: "Iran", flag: "🇮🇷", colors: ["#239F40", "#DA0000"] },
      { name: "Uzbekistan", flag: "🇺🇿", colors: ["#1EB53A", "#0099B5"] },
      { name: "Indonesia", flag: "🇮🇩", colors: ["#CE1126", "#FFFFFF"] }
    ]
  },
  {
    label: "Group K",
    nations: [
      { name: "Japan", flag: "🇯🇵", colors: ["#BC002D", "#FFFFFF"] },
      { name: "South Korea", flag: "🇰🇷", colors: ["#003478", "#CD2E3A"] },
      { name: "Australia", flag: "🇦🇺", colors: ["#00008B", "#FF0000"] },
      { name: "New Zealand", flag: "🇳🇿", colors: ["#00247D", "#CC142B"] }
    ]
  },
  {
    label: "Group L",
    nations: [
      { name: "Algeria", flag: "🇩🇿", colors: ["#006233", "#FFFFFF"] },
      { name: "Tunisia", flag: "🇹🇳", colors: ["#E70013", "#FFFFFF"] },
      { name: "Ghana", flag: "🇬🇭", colors: ["#006B3F", "#FCD116"] },
      { name: "Sweden", flag: "🇸🇪", colors: ["#006AA7", "#FECC02"] }
    ]
  }
];

export default function NationSelector({ onSelect }: { onSelect: (nation: Nation) => void }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="relative mx-4 w-full max-w-2xl rounded-2xl border border-white/10 bg-[#07090c]/95 p-6 shadow-2xl">
        <h2 className="mb-1 text-center text-2xl font-semibold uppercase tracking-[0.18em] text-white">
          Choose Your Nation
        </h2>
        <p className="mb-5 text-center text-xs uppercase tracking-[0.24em] text-white/40">
          FIFA World Cup 2026 · 48 Teams
        </p>
        <div className="max-h-[70vh] overflow-y-auto space-y-1 pr-1">
          {GROUPS.map((group) => (
            <div key={group.label} className="rounded-lg border border-white/8 overflow-hidden">
              <button
                onClick={() => setOpenGroup(openGroup === group.label ? null : group.label)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.22em] text-white/60 hover:bg-white/5 transition-colors"
              >
                <span>{group.label}</span>
                <span className="text-white/30 transition-transform" style={{ transform: openGroup === group.label ? "rotate(180deg)" : "none" }}>▾</span>
              </button>
              {openGroup === group.label && (
                <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4">
                  {group.nations.map((nation) => (
                    <button
                      key={nation.name}
                      onClick={() => onSelect(nation)}
                      className="flex flex-col items-center gap-2 rounded-lg border border-white/8 bg-white/[0.04] p-3 text-center transition-all hover:border-white/20 hover:bg-white/10 active:scale-95"
                    >
                      <span className="text-3xl leading-none">{nation.flag}</span>
                      <span className="text-[0.68rem] font-medium uppercase tracking-[0.1em] text-white/70 leading-tight">{nation.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
