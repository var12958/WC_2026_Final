"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import STATIC_GROUPS, { TEAM_FLAGS } from "@/lib/data/world-cup-48";
import { WC_TEAM_API_IDS } from "@/lib/data/wc-team-api-ids";

const LS_KEY = "wc-dream-team";
const API_BASE = "https://v3.football.api-sports.io";
const API_KEY = "55bc8b68b654e8b9d070056834d07fc0";
const API_HOST = "v3.football.api-sports.io";

type Formation = "4-3-3" | "4-4-2" | "3-5-2";
type Pos = "GK" | "DEF" | "MID" | "FWD";

type SlotDef = { id: string; pos: Pos; x: number; y: number };

type DreamPlayer = {
  name: string;
  country: string;
  flag: string;
  apiPosition?: string;
};

type SavedDreamTeam = {
  formation: Formation;
  slots: Record<string, DreamPlayer | null>;
};

type SquadPlayer = {
  id?: number;
  name?: string;
  position?: string;
};

const FORMATIONS: Formation[] = ["4-3-3", "4-4-2", "3-5-2"];

const FORMATION_SLOTS: Record<Formation, SlotDef[]> = {
  "4-3-3": [
    { id: "gk", pos: "GK", x: 50, y: 90 },
    { id: "d1", pos: "DEF", x: 14, y: 74 },
    { id: "d2", pos: "DEF", x: 38, y: 74 },
    { id: "d3", pos: "DEF", x: 62, y: 74 },
    { id: "d4", pos: "DEF", x: 86, y: 74 },
    { id: "m1", pos: "MID", x: 24, y: 52 },
    { id: "m2", pos: "MID", x: 50, y: 52 },
    { id: "m3", pos: "MID", x: 76, y: 52 },
    { id: "f1", pos: "FWD", x: 24, y: 26 },
    { id: "f2", pos: "FWD", x: 50, y: 26 },
    { id: "f3", pos: "FWD", x: 76, y: 26 },
  ],
  "4-4-2": [
    { id: "gk", pos: "GK", x: 50, y: 90 },
    { id: "d1", pos: "DEF", x: 14, y: 74 },
    { id: "d2", pos: "DEF", x: 38, y: 74 },
    { id: "d3", pos: "DEF", x: 62, y: 74 },
    { id: "d4", pos: "DEF", x: 86, y: 74 },
    { id: "m1", pos: "MID", x: 12, y: 52 },
    { id: "m2", pos: "MID", x: 36, y: 52 },
    { id: "m3", pos: "MID", x: 64, y: 52 },
    { id: "m4", pos: "MID", x: 88, y: 52 },
    { id: "f1", pos: "FWD", x: 35, y: 26 },
    { id: "f2", pos: "FWD", x: 65, y: 26 },
  ],
  "3-5-2": [
    { id: "gk", pos: "GK", x: 50, y: 90 },
    { id: "d1", pos: "DEF", x: 24, y: 74 },
    { id: "d2", pos: "DEF", x: 50, y: 74 },
    { id: "d3", pos: "DEF", x: 76, y: 74 },
    { id: "m1", pos: "MID", x: 8, y: 52 },
    { id: "m2", pos: "MID", x: 28, y: 52 },
    { id: "m3", pos: "MID", x: 50, y: 52 },
    { id: "m4", pos: "MID", x: 72, y: 52 },
    { id: "m5", pos: "MID", x: 92, y: 52 },
    { id: "f1", pos: "FWD", x: 35, y: 26 },
    { id: "f2", pos: "FWD", x: 65, y: 26 },
  ],
};

const WC_NATIONS = STATIC_GROUPS.flatMap((g) => g.teams).sort((a, b) =>
  a.name.localeCompare(b.name)
);

function emptySlots(formation: Formation): Record<string, DreamPlayer | null> {
  const slots: Record<string, DreamPlayer | null> = {};
  for (const s of FORMATION_SLOTS[formation]) slots[s.id] = null;
  return slots;
}

function getThemeAccent(): string {
  if (typeof window === "undefined") return "#00bfa6";
  try {
    const c = JSON.parse(localStorage.getItem("wc-theme-colors") ?? "null") as [string, string] | null;
    return c?.[0] ?? "#00bfa6";
  } catch {
    return "#00bfa6";
  }
}

function matchesPosition(apiPos: string | undefined, slotPos: Pos): boolean {
  if (!apiPos) return false;
  const p = apiPos.toLowerCase();
  if (slotPos === "GK") return p.includes("goal") || p === "g";
  if (slotPos === "DEF") return p.includes("def") || p === "d";
  if (slotPos === "MID") return p.includes("mid") || p === "m";
  return p.includes("attack") || p.includes("forward") || p === "f" || p.includes("striker");
}

async function fetchSquad(teamId: number): Promise<SquadPlayer[]> {
  const res = await fetch(`${API_BASE}/players/squads?team=${teamId}`, {
    headers: {
      "x-rapidapi-key": API_KEY,
      "x-rapidapi-host": API_HOST,
    },
  });
  if (!res.ok) throw new Error(`Squad fetch failed (${res.status})`);
  const payload = (await res.json()) as {
    response?: Array<{ players?: SquadPlayer[] }>;
  };
  return payload.response?.[0]?.players ?? [];
}

export default function DreamTeam() {
  const [accent, setAccent] = useState("#00bfa6");
  const [formation, setFormation] = useState<Formation>("4-3-3");
  const [slots, setSlots] = useState<Record<string, DreamPlayer | null>>(() =>
    emptySlots("4-3-3")
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSlot, setActiveSlot] = useState<SlotDef | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [pickedCountry, setPickedCountry] = useState<string | null>(null);
  const [squad, setSquad] = useState<SquadPlayer[]>([]);
  const [squadLoading, setSquadLoading] = useState(false);
  const [apiFailed, setApiFailed] = useState(false);
  const [manualName, setManualName] = useState("");
  const [countrySearch, setCountrySearch] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const slotDefs = FORMATION_SLOTS[formation];

  useEffect(() => {
    setAccent(getThemeAccent());
    const onStorage = () => setAccent(getThemeAccent());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as SavedDreamTeam;
      if (saved.formation && FORMATIONS.includes(saved.formation)) {
        setFormation(saved.formation);
        const base = emptySlots(saved.formation);
        for (const id of Object.keys(base)) {
          if (saved.slots?.[id]) base[id] = saved.slots[id];
        }
        setSlots(base);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const allFilled = useMemo(
    () => slotDefs.every((s) => slots[s.id]?.name),
    [slotDefs, slots]
  );

  const filteredNations = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return WC_NATIONS;
    return WC_NATIONS.filter((n) => n.name.toLowerCase().includes(q));
  }, [countrySearch]);

  const filteredSquad = useMemo(() => {
    if (!activeSlot) return squad;
    return squad.filter((p) => matchesPosition(p.position, activeSlot.pos));
  }, [squad, activeSlot]);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setActiveSlot(null);
    setStep(1);
    setPickedCountry(null);
    setSquad([]);
    setApiFailed(false);
    setManualName("");
    setCountrySearch("");
    setSquadLoading(false);
  }, []);

  function openSlot(slot: SlotDef) {
    setActiveSlot(slot);
    setStep(1);
    setPickedCountry(null);
    setSquad([]);
    setApiFailed(false);
    setManualName("");
    setCountrySearch("");
    setModalOpen(true);
  }

  function changeFormation(f: Formation) {
    setFormation(f);
    setSlots(emptySlots(f));
  }

  async function pickCountry(country: string) {
    setPickedCountry(country);
    setStep(2);
    setSquadLoading(true);
    setApiFailed(false);
    setSquad([]);
    const teamId = WC_TEAM_API_IDS[country];
    if (!teamId) {
      setApiFailed(true);
      setSquadLoading(false);
      return;
    }
    try {
      const players = await fetchSquad(teamId);
      setSquad(players);
      if (players.length === 0) setApiFailed(true);
    } catch {
      setApiFailed(true);
    } finally {
      setSquadLoading(false);
    }
  }

  function fillSlot(player: DreamPlayer) {
    if (!activeSlot) return;
    setSlots((prev) => ({ ...prev, [activeSlot.id]: player }));
    closeModal();
  }

  function confirmManual() {
    const name = manualName.trim();
    if (!name || !pickedCountry || !activeSlot) return;
    fillSlot({
      name,
      country: pickedCountry,
      flag: TEAM_FLAGS[pickedCountry] ?? "🏳",
    });
  }

  function pickSquadPlayer(p: SquadPlayer) {
    if (!pickedCountry || !p.name) return;
    fillSlot({
      name: p.name,
      country: pickedCountry,
      flag: TEAM_FLAGS[pickedCountry] ?? "🏳",
      apiPosition: p.position,
    });
  }

  function saveDreamTeam() {
    const data: SavedDreamTeam = { formation, slots };
    localStorage.setItem(LS_KEY, JSON.stringify(data));
    setToast("Dream team saved!");
    setTimeout(() => setToast(null), 3000);
  }

  return (
    <section className="mt-10">
      <div className="mb-4">
        <div className="text-[0.6rem] uppercase tracking-widest text-white/40">Build Your XI</div>
        <h2 className="text-xl font-black uppercase text-white">Dream Team</h2>
      </div>

      {/* Formation selector */}
      <div className="mb-5 flex flex-wrap justify-center gap-2">
        {FORMATIONS.map((f) => {
          const active = formation === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => changeFormation(f)}
              className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all"
              style={
                active
                  ? {
                      backgroundColor: `${accent}33`,
                      border: `2px solid ${accent}`,
                      color: accent,
                    }
                  : {
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "2px solid rgba(255,255,255,0.12)",
                      color: "rgba(255,255,255,0.55)",
                    }
              }
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Pitch */}
      <div className="mx-auto w-full max-w-[420px]">
        <div
          className="relative w-full overflow-hidden rounded-xl"
          style={{
            aspectRatio: "2/3",
            backgroundColor: "#1a5c2a",
          }}
        >
          {/* Pitch markings */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, transparent 49.5%, rgba(255,255,255,0.85) 49.5%, rgba(255,255,255,0.85) 50.5%, transparent 50.5%)",
            }}
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[22%] w-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/85"
          />
          <div className="pointer-events-none absolute left-[12%] top-[8%] h-[18%] w-[76%] border-2 border-white/85" />
          <div className="pointer-events-none absolute bottom-[8%] left-[12%] h-[18%] w-[76%] border-2 border-white/85" />
          <div className="pointer-events-none absolute left-[28%] top-[8%] h-[8%] w-[44%] border-2 border-t-0 border-white/85" />
          <div className="pointer-events-none absolute bottom-[8%] left-[28%] h-[8%] w-[44%] border-2 border-b-0 border-white/85" />

          {/* Player slots */}
          {slotDefs.map((slot) => {
            const player = slots[slot.id];
            const filled = !!player;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => openSlot(slot)}
                className="absolute flex flex-col items-center justify-center rounded-full text-center transition-transform hover:scale-105 active:scale-95"
                style={{
                  width: 52,
                  height: 52,
                  left: `${slot.x}%`,
                  top: `${slot.y}%`,
                  transform: "translate(-50%, -50%)",
                  backgroundColor: filled ? "rgba(0,0,0,0.55)" : "rgba(0,0,0,0.35)",
                  border: filled ? `2px solid ${accent}` : "2px dashed rgba(255,255,255,0.45)",
                  boxShadow: filled ? `0 0 12px ${accent}55` : undefined,
                }}
                aria-label={filled ? player!.name : `Add ${slot.pos}`}
              >
                {filled ? (
                  <>
                    <span className="text-base leading-none">{player!.flag}</span>
                    <span className="mt-0.5 max-w-[48px] truncate px-0.5 text-[0.45rem] font-bold leading-tight text-white">
                      {player!.name.split(" ").pop()}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[0.5rem] font-bold text-white/70">{slot.pos}</span>
                    <span className="text-lg font-light text-white/80 leading-none">+</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {allFilled && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={saveDreamTeam}
            className="rounded-full px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: accent }}
          >
            Save Dream Team
          </button>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md"
          style={{ backgroundColor: `${accent}ee`, border: `1px solid ${accent}` }}
          role="status"
        >
          {toast}
        </div>
      )}

      {/* Modal */}
      {modalOpen && activeSlot && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dream-team-modal-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-label="Close"
            onClick={closeModal}
          />
          <div
            className="relative z-10 flex max-h-[min(88vh,640px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h3 id="dream-team-modal-title" className="text-sm font-bold uppercase tracking-wider text-white">
                  {step === 1 ? "Pick nation" : "Pick player"}
                </h3>
                <p className="text-xs text-white/45">
                  {step === 1
                    ? `${activeSlot.pos} slot`
                    : `${pickedCountry} · ${activeSlot.pos}`}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {step === 1 && (
                <>
                  <input
                    type="search"
                    placeholder="Search country..."
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    className="mb-4 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-white/25"
                  />
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {filteredNations.map((n) => (
                      <button
                        key={n.name}
                        type="button"
                        onClick={() => pickCountry(n.name)}
                        className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:border-white/25 hover:bg-white/10"
                      >
                        <span className="text-2xl">{n.flag}</span>
                        <span className="text-center text-[0.65rem] font-semibold leading-tight text-white/80">
                          {n.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setPickedCountry(null);
                      setSquad([]);
                      setApiFailed(false);
                      setManualName("");
                    }}
                    className="mb-3 text-xs font-semibold text-white/50 hover:text-white"
                  >
                    ← Change country
                  </button>

                  {squadLoading && (
                    <p className="py-8 text-center text-sm text-white/40">Loading squad…</p>
                  )}

                  {!squadLoading && !apiFailed && filteredSquad.length > 0 && (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {filteredSquad.map((p) => (
                        <button
                          key={`${p.id ?? p.name}`}
                          type="button"
                          onClick={() => pickSquadPlayer(p)}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left transition-colors hover:border-white/25 hover:bg-white/10"
                        >
                          <span className="truncate text-sm font-semibold text-white">{p.name}</span>
                          <span
                            className="shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-bold uppercase"
                            style={{ backgroundColor: `${accent}33`, color: accent }}
                          >
                            {p.position?.slice(0, 3) ?? activeSlot.pos}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {!squadLoading && (apiFailed || filteredSquad.length === 0) && (
                    <div className="space-y-3">
                      <p className="text-xs text-white/45">
                        Squad unavailable — enter a player name manually.
                      </p>
                      <input
                        type="text"
                        placeholder="Player name"
                        value={manualName}
                        onChange={(e) => setManualName(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && confirmManual()}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-white/25"
                      />
                      <button
                        type="button"
                        onClick={confirmManual}
                        disabled={!manualName.trim()}
                        className="w-full rounded-lg py-2.5 text-sm font-bold uppercase tracking-wider text-white disabled:opacity-40"
                        style={{ backgroundColor: accent }}
                      >
                        Add player
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
