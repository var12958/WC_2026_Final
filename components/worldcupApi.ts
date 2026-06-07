"use client";

import { WC_LEAGUE_ID, WC_SEASON } from "@/lib/constants";

const BASE_URL = "https://v3.football.api-sports.io";
const API_KEY = "55bc8b68b654e8b9d070056834d07fc0";
const API_HOST = "v3.football.api-sports.io";
const TTL = 60_000;

type CacheEntry<T> = {
  timestamp: number;
  data: T;
};

export type ApiTeam = {
  id?: number;
  name?: string;
  logo?: string;
};

export type Fixture = {
  fixture: {
    id: number;
    date: string;
    venue?: { name?: string; city?: string };
    status?: { short?: string; long?: string; elapsed?: number | null };
  };
  league?: { round?: string };
  teams: {
    home: ApiTeam;
    away: ApiTeam;
  };
  goals?: { home: number | null; away: number | null };
  score?: unknown;
};

export type StandingGroup = {
  group: string;
  rows: Array<{
    rank: number;
    team: ApiTeam;
    group?: string;
    all?: { played?: number; win?: number; draw?: number; lose?: number; goals?: { for?: number; against?: number } };
    goalsDiff?: number;
    points?: number;
  }>;
};

export type TopScorer = {
  player?: { id?: number; name?: string; photo?: string };
  statistics?: Array<{
    team?: ApiTeam;
    goals?: { total?: number; assists?: number | null };
  }>;
};

export type Lineup = {
  team?: ApiTeam;
  formation?: string;
  startXI?: Array<{ player?: { id?: number; name?: string; number?: number; pos?: string } }>;
};

export type FixturePlayerStats = {
  team?: ApiTeam;
  players?: Array<{
    player?: { id?: number; name?: string; photo?: string };
    statistics?: Array<{
      games?: { minutes?: number; position?: string; rating?: string };
      goals?: { total?: number; assists?: number };
      passes?: { total?: number };
      tackles?: { total?: number };
    }>;
  }>;
};

export function worldCupEndpoint(path: string, params: Record<string, string | number | boolean | undefined> = {}) {
  const search = new URLSearchParams();
  search.set("league", String(WC_LEAGUE_ID));
  search.set("season", String(WC_SEASON));

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) search.set(key, String(value));
  });

  return `${path}?${search.toString()}`;
}

export async function apiFootball<T>(endpoint: string): Promise<T> {
  const key = `wc-api:${endpoint}`;
  const now = Date.now();
  const cached = typeof window !== "undefined" ? window.localStorage.getItem(key) : null;

  if (cached) {
    try {
      const parsed = JSON.parse(cached) as CacheEntry<T>;
      if (now - parsed.timestamp < TTL) return parsed.data;
    } catch {
      window.localStorage.removeItem(key);
    }
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "x-rapidapi-key": API_KEY,
      "x-rapidapi-host": API_HOST
    }
  });

  if (!response.ok) {
    throw new Error(`API-Football request failed (${response.status})`);
  }

  const payload = (await response.json()) as { response?: T; errors?: unknown };
  const data = (payload.response ?? ([] as T)) as T;

  try {
    window.localStorage.setItem(key, JSON.stringify({ timestamp: now, data }));
  } catch {
  }

  return data;
}

export function formatIstTime(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(new Date(date));
}

export function formatIstDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(new Date(date));
}

export function getMatchState(match: Fixture) {
  const short = match.fixture.status?.short ?? "";
  return {
    isLive: ["1H", "2H", "ET", "P", "BT", "INT", "LIVE"].includes(short),
    isFinished: ["FT", "AET", "PEN"].includes(short),
    isUpcoming: ["TBD", "NS"].includes(short) || new Date(match.fixture.date).getTime() > Date.now()
  };
}
