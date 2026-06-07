// FIFA World Cup 2026 — 48 teams, 12 groups, 72 group-stage matches
// All times in IST (Asia/Kolkata, UTC+05:30). ET kickoff + 9h30m = IST.

export type TeamCode =
  | "MEX" | "RSA" | "KOR" | "CZE"
  | "CAN" | "BIH" | "QAT" | "SUI"
  | "BRA" | "MAR" | "HAI" | "SCO"
  | "USA" | "PAR" | "AUS" | "TUR"
  | "GER" | "CUW" | "CIV" | "ECU"
  | "NED" | "JPN" | "SWE" | "TUN"
  | "BEL" | "EGY" | "IRN" | "NZL"
  | "ESP" | "CPV" | "KSA" | "URU"
  | "FRA" | "SEN" | "IRQ" | "NOR"
  | "ARG" | "ALG" | "AUT" | "JOR"
  | "POR" | "COD" | "UZB" | "COL"
  | "ENG" | "CRO" | "GHA" | "PAN";

export type Stage = "Group Stage";

export type Fixture = {
  id: number;
  home: string;
  homeCode: TeamCode;
  away: string;
  awayCode: TeamCode;
  group: string;          // "Group A" … "Group L"
  dateIST: string;        // ISO 8601 with +05:30 offset
  venue: string;
  city: string;
  stage: Stage;
};

export type StaticTeam = { name: string; flag: string; code: TeamCode };
export type StaticGroup = { group: string; teams: StaticTeam[] };

// ─── FLAGS (48 nations) ────────────────────────────────────────────────────
export const TEAM_FLAGS: Record<string, string> = {
  // Group A
  "Mexico": "🇲🇽",
  "South Africa": "🇿🇦",
  "Korea Republic": "🇰🇷",
  "Czechia": "🇨🇿",
  // Group B
  "Canada": "🇨🇦",
  "Bosnia & Herzegovina": "🇧🇦",
  "Qatar": "🇶🇦",
  "Switzerland": "🇨🇭",
  // Group C
  "Brazil": "🇧🇷",
  "Morocco": "🇲🇦",
  "Haiti": "🇭🇹",
  "Scotland": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  // Group D
  "USA": "🇺🇸",
  "Paraguay": "🇵🇾",
  "Australia": "🇦🇺",
  "Türkiye": "🇹🇷",
  // Group E
  "Germany": "🇩🇪",
  "Curaçao": "🇨🇼",
  "Côte d'Ivoire": "🇨🇮",
  "Ecuador": "🇪🇨",
  // Group F
  "Netherlands": "🇳🇱",
  "Japan": "🇯🇵",
  "Sweden": "🇸🇪",
  "Tunisia": "🇹🇳",
  // Group G
  "Belgium": "🇧🇪",
  "Egypt": "🇪🇬",
  "IR Iran": "🇮🇷",
  "New Zealand": "🇳🇿",
  // Group H
  "Spain": "🇪🇸",
  "Cabo Verde": "🇨🇻",
  "Saudi Arabia": "🇸🇦",
  "Uruguay": "🇺🇾",
  // Group I
  "France": "🇫🇷",
  "Senegal": "🇸🇳",
  "Iraq": "🇮🇶",
  "Norway": "🇳🇴",
  // Group J
  "Argentina": "🇦🇷",
  "Algeria": "🇩🇿",
  "Austria": "🇦🇹",
  "Jordan": "🇯🇴",
  // Group K
  "Portugal": "🇵🇹",
  "Congo DR": "🇨🇩",
  "Uzbekistan": "🇺🇿",
  "Colombia": "🇨🇴",
  // Group L
  "England": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  "Croatia": "🇭🇷",
  "Ghana": "🇬🇭",
  "Panama": "🇵🇦",
};

// ─── GROUPS ────────────────────────────────────────────────────────────────
const GROUPS: StaticGroup[] = [
  { group: "Group A", teams: [
    { name: "Mexico",         flag: "🇲🇽", code: "MEX" },
    { name: "South Africa",   flag: "🇿🇦", code: "RSA" },
    { name: "Korea Republic", flag: "🇰🇷", code: "KOR" },
    { name: "Czechia",        flag: "🇨🇿", code: "CZE" },
  ]},
  { group: "Group B", teams: [
    { name: "Canada",              flag: "🇨🇦", code: "CAN" },
    { name: "Bosnia & Herzegovina",flag: "🇧🇦", code: "BIH" },
    { name: "Qatar",               flag: "🇶🇦", code: "QAT" },
    { name: "Switzerland",         flag: "🇨🇭", code: "SUI" },
  ]},
  { group: "Group C", teams: [
    { name: "Brazil",   flag: "🇧🇷", code: "BRA" },
    { name: "Morocco",  flag: "🇲🇦", code: "MAR" },
    { name: "Haiti",    flag: "🇭🇹", code: "HAI" },
    { name: "Scotland", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", code: "SCO" },
  ]},
  { group: "Group D", teams: [
    { name: "USA",       flag: "🇺🇸", code: "USA" },
    { name: "Paraguay",  flag: "🇵🇾", code: "PAR" },
    { name: "Australia", flag: "🇦🇺", code: "AUS" },
    { name: "Türkiye",   flag: "🇹🇷", code: "TUR" },
  ]},
  { group: "Group E", teams: [
    { name: "Germany",       flag: "🇩🇪", code: "GER" },
    { name: "Curaçao",       flag: "🇨🇼", code: "CUW" },
    { name: "Côte d'Ivoire", flag: "🇨🇮", code: "CIV" },
    { name: "Ecuador",       flag: "🇪🇨", code: "ECU" },
  ]},
  { group: "Group F", teams: [
    { name: "Netherlands", flag: "🇳🇱", code: "NED" },
    { name: "Japan",       flag: "🇯🇵", code: "JPN" },
    { name: "Sweden",      flag: "🇸🇪", code: "SWE" },
    { name: "Tunisia",     flag: "🇹🇳", code: "TUN" },
  ]},
  { group: "Group G", teams: [
    { name: "Belgium",     flag: "🇧🇪", code: "BEL" },
    { name: "Egypt",       flag: "🇪🇬", code: "EGY" },
    { name: "IR Iran",     flag: "🇮🇷", code: "IRN" },
    { name: "New Zealand", flag: "🇳🇿", code: "NZL" },
  ]},
  { group: "Group H", teams: [
    { name: "Spain",       flag: "🇪🇸", code: "ESP" },
    { name: "Cabo Verde",  flag: "🇨🇻", code: "CPV" },
    { name: "Saudi Arabia",flag: "🇸🇦", code: "KSA" },
    { name: "Uruguay",     flag: "🇺🇾", code: "URU" },
  ]},
  { group: "Group I", teams: [
    { name: "France",  flag: "🇫🇷", code: "FRA" },
    { name: "Senegal", flag: "🇸🇳", code: "SEN" },
    { name: "Iraq",    flag: "🇮🇶", code: "IRQ" },
    { name: "Norway",  flag: "🇳🇴", code: "NOR" },
  ]},
  { group: "Group J", teams: [
    { name: "Argentina", flag: "🇦🇷", code: "ARG" },
    { name: "Algeria",   flag: "🇩🇿", code: "ALG" },
    { name: "Austria",   flag: "🇦🇹", code: "AUT" },
    { name: "Jordan",    flag: "🇯🇴", code: "JOR" },
  ]},
  { group: "Group K", teams: [
    { name: "Portugal",  flag: "🇵🇹", code: "POR" },
    { name: "Congo DR",  flag: "🇨🇩", code: "COD" },
    { name: "Uzbekistan",flag: "🇺🇿", code: "UZB" },
    { name: "Colombia",  flag: "🇨🇴", code: "COL" },
  ]},
  { group: "Group L", teams: [
    { name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", code: "ENG" },
    { name: "Croatia", flag: "🇭🇷", code: "CRO" },
    { name: "Ghana",   flag: "🇬🇭", code: "GHA" },
    { name: "Panama",  flag: "🇵🇦", code: "PAN" },
  ]},
];

// ─── HELPER: build a fixture ───────────────────────────────────────────────
type Raw = [number, string, TeamCode, string, TeamCode, string, string, string, string];
function f([id, home, homeCode, away, awayCode, group, dateIST, venue, city]: Raw): Fixture {
  return { id, home, homeCode, away, awayCode, group, dateIST, venue, city, stage: "Group Stage" };
}

// ─── FIXTURES (72 group-stage matches) ─────────────────────────────────────
// 3 matchdays, each spanning 2 ET days (Day A + Day B). Per group [T1,T2,T3,T4]:
//   MD1:  T1 vs T2 (Day A), T3 vs T4 (Day B)
//   MD2:  T1 vs T3 (Day A), T2 vs T4 (Day B)
//   MD3:  T1 vs T4 (Day A), T2 vs T3 (Day B)
// Each matchday, every group plays exactly once on each day (24 matches/day,
// 4 time slots × 3 group matches/slot = 12 groups/day).

export const STATIC_FIXTURES: Fixture[] = [
  // ── MATCHDAY 1 — June 11/12 ET (June 11–13 IST) ───────────────────────────
  // Day A · Slot 1 · 12:00 ET = 21:30 IST (June 11) · SoFi Stadium, Los Angeles
  f([1,  "USA",       "USA", "Paraguay",  "PAR", "Group D", "2026-06-11T21:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([2,  "Germany",   "GER", "Curaçao",   "CUW", "Group E", "2026-06-11T21:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([3,  "Netherlands","NED","Japan",     "JPN", "Group F", "2026-06-11T21:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),

  // Day A · Slot 2 · 15:00 ET = 00:30 IST (June 12) · Estadio Azteca, Mexico City
  f([4,  "Mexico",     "MEX", "South Africa","RSA","Group A", "2026-06-12T00:30:00+05:30", "Estadio Azteca",        "Mexico City"]),
  f([5,  "Canada",     "CAN", "Bosnia & Herzegovina","BIH","Group B", "2026-06-12T00:30:00+05:30", "Estadio Azteca","Mexico City"]),
  f([6,  "Brazil",     "BRA", "Morocco",   "MAR", "Group C", "2026-06-12T00:30:00+05:30", "Estadio Azteca",        "Mexico City"]),

  // Day A · Slot 3 · 18:00 ET = 03:30 IST (June 12) · MetLife Stadium, New York
  f([7,  "Belgium",    "BEL", "Egypt",     "EGY", "Group G", "2026-06-12T03:30:00+05:30", "MetLife Stadium",       "New York"]),
  f([8,  "Spain",      "ESP", "Cabo Verde","CPV", "Group H", "2026-06-12T03:30:00+05:30", "MetLife Stadium",       "New York"]),
  f([9,  "France",     "FRA", "Senegal",   "SEN", "Group I", "2026-06-12T03:30:00+05:30", "MetLife Stadium",       "New York"]),

  // Day A · Slot 4 · 20:00 ET = 05:30 IST (June 12) · AT&T Stadium, Dallas
  f([10, "Argentina",  "ARG", "Algeria",   "ALG", "Group J", "2026-06-12T05:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([11, "Portugal",   "POR", "Congo DR",  "COD", "Group K", "2026-06-12T05:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([12, "England",    "ENG", "Croatia",   "CRO", "Group L", "2026-06-12T05:30:00+05:30", "AT&T Stadium",          "Dallas"]),

  // Day B · Slot 1 · 12:00 ET = 21:30 IST (June 12) · Hard Rock Stadium, Miami
  f([13, "Australia",  "AUS", "Türkiye",   "TUR", "Group D", "2026-06-12T21:30:00+05:30", "Hard Rock Stadium",     "Miami"]),
  f([14, "Côte d'Ivoire","CIV","Ecuador", "ECU", "Group E", "2026-06-12T21:30:00+05:30", "Hard Rock Stadium",     "Miami"]),
  f([15, "Sweden",     "SWE", "Tunisia",   "TUN", "Group F", "2026-06-12T21:30:00+05:30", "Hard Rock Stadium",     "Miami"]),

  // Day B · Slot 2 · 15:00 ET = 00:30 IST (June 13) · BMO Field, Toronto
  f([16, "Korea Republic","KOR","Czechia","CZE", "Group A", "2026-06-13T00:30:00+05:30", "BMO Field",             "Toronto"]),
  f([17, "Qatar",      "QAT", "Switzerland","SUI","Group B", "2026-06-13T00:30:00+05:30", "BMO Field",             "Toronto"]),
  f([18, "Haiti",      "HAI", "Scotland",  "SCO", "Group C", "2026-06-13T00:30:00+05:30", "BMO Field",             "Toronto"]),

  // Day B · Slot 3 · 18:00 ET = 03:30 IST (June 13) · Levi's Stadium, San Francisco
  f([19, "IR Iran",    "IRN", "New Zealand","NZL","Group G", "2026-06-13T03:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([20, "Saudi Arabia","KSA","Uruguay",   "URU", "Group H", "2026-06-13T03:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([21, "Iraq",       "IRQ", "Norway",    "NOR", "Group I", "2026-06-13T03:30:00+05:30", "Levi's Stadium",        "San Francisco"]),

  // Day B · Slot 4 · 20:00 ET = 05:30 IST (June 13) · BC Place, Vancouver
  f([22, "Austria",    "AUT", "Jordan",    "JOR", "Group J", "2026-06-13T05:30:00+05:30", "BC Place",              "Vancouver"]),
  f([23, "Uzbekistan", "UZB", "Colombia",  "COL", "Group K", "2026-06-13T05:30:00+05:30", "BC Place",              "Vancouver"]),
  f([24, "Ghana",      "GHA", "Panama",    "PAN", "Group L", "2026-06-13T05:30:00+05:30", "BC Place",              "Vancouver"]),

  // ── MATCHDAY 2 — June 18/19 ET (June 18–20 IST) ──────────────────────────
  // Day A · Slot 1 · 12:00 ET = 21:30 IST (June 18) · Mercedes-Benz Stadium, Atlanta
  f([25, "USA",        "USA", "Australia", "AUS", "Group D", "2026-06-18T21:30:00+05:30", "Mercedes-Benz Stadium", "Atlanta"]),
  f([26, "Germany",    "GER", "Côte d'Ivoire","CIV","Group E","2026-06-18T21:30:00+05:30","Mercedes-Benz Stadium", "Atlanta"]),
  f([27, "Netherlands","NED", "Sweden",    "SWE", "Group F", "2026-06-18T21:30:00+05:30", "Mercedes-Benz Stadium", "Atlanta"]),

  // Day A · Slot 2 · 15:00 ET = 00:30 IST (June 19) · NRG Stadium, Houston
  f([28, "Mexico",     "MEX", "Korea Republic","KOR","Group A","2026-06-19T00:30:00+05:30","NRG Stadium",          "Houston"]),
  f([29, "Canada",     "CAN", "Qatar",     "QAT", "Group B", "2026-06-19T00:30:00+05:30", "NRG Stadium",           "Houston"]),
  f([30, "Brazil",     "BRA", "Haiti",     "HAI", "Group C", "2026-06-19T00:30:00+05:30", "NRG Stadium",           "Houston"]),

  // Day A · Slot 3 · 18:00 ET = 03:30 IST (June 19) · Lumen Field, Seattle
  f([31, "Belgium",    "BEL", "IR Iran",   "IRN", "Group G", "2026-06-19T03:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([32, "Spain",      "ESP", "Saudi Arabia","KSA","Group H","2026-06-19T03:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([33, "France",     "FRA", "Iraq",      "IRQ", "Group I", "2026-06-19T03:30:00+05:30", "Lumen Field",           "Seattle"]),

  // Day A · Slot 4 · 20:00 ET = 05:30 IST (June 19) · Lincoln Financial Field, Philadelphia
  f([34, "Argentina",  "ARG", "Austria",   "AUT", "Group J", "2026-06-19T05:30:00+05:30", "Lincoln Financial Field","Philadelphia"]),
  f([35, "Portugal",   "POR", "Uzbekistan","UZB", "Group K", "2026-06-19T05:30:00+05:30", "Lincoln Financial Field","Philadelphia"]),
  f([36, "England",    "ENG", "Ghana",     "GHA", "Group L", "2026-06-19T05:30:00+05:30", "Lincoln Financial Field","Philadelphia"]),

  // Day B · Slot 1 · 12:00 ET = 21:30 IST (June 19) · GEHA Field at Arrowhead, Kansas City
  f([37, "Paraguay",   "PAR", "Türkiye",   "TUR", "Group D", "2026-06-19T21:30:00+05:30", "GEHA Field at Arrowhead","Kansas City"]),
  f([38, "Curaçao",    "CUW", "Ecuador",   "ECU", "Group E", "2026-06-19T21:30:00+05:30", "GEHA Field at Arrowhead","Kansas City"]),
  f([39, "Japan",      "JPN", "Tunisia",   "TUN", "Group F", "2026-06-19T21:30:00+05:30", "GEHA Field at Arrowhead","Kansas City"]),

  // Day B · Slot 2 · 15:00 ET = 00:30 IST (June 20) · Bank of America Stadium, Charlotte
  f([40, "South Africa","RSA","Czechia",   "CZE", "Group A", "2026-06-20T00:30:00+05:30", "Bank of America Stadium","Charlotte"]),
  f([41, "Bosnia & Herzegovina","BIH","Switzerland","SUI","Group B","2026-06-20T00:30:00+05:30","Bank of America Stadium","Charlotte"]),
  f([42, "Morocco",    "MAR", "Scotland",  "SCO", "Group C", "2026-06-20T00:30:00+05:30", "Bank of America Stadium","Charlotte"]),

  // Day B · Slot 3 · 18:00 ET = 03:30 IST (June 20) · Empower Field, Denver
  f([43, "Egypt",      "EGY", "New Zealand","NZL","Group G", "2026-06-20T03:30:00+05:30", "Empower Field",         "Denver"]),
  f([44, "Cabo Verde", "CPV", "Uruguay",   "URU", "Group H", "2026-06-20T03:30:00+05:30", "Empower Field",         "Denver"]),
  f([45, "Senegal",    "SEN", "Norway",    "NOR", "Group I", "2026-06-20T03:30:00+05:30", "Empower Field",         "Denver"]),

  // Day B · Slot 4 · 20:00 ET = 05:30 IST (June 20) · Allegiant Stadium, Las Vegas
  f([46, "Algeria",    "ALG", "Jordan",    "JOR", "Group J", "2026-06-20T05:30:00+05:30", "Allegiant Stadium",     "Las Vegas"]),
  f([47, "Congo DR",   "COD", "Colombia",  "COL", "Group K", "2026-06-20T05:30:00+05:30", "Allegiant Stadium",     "Las Vegas"]),
  f([48, "Croatia",    "CRO", "Panama",    "PAN", "Group L", "2026-06-20T05:30:00+05:30", "Allegiant Stadium",     "Las Vegas"]),

  // ── MATCHDAY 3 — June 25/26 ET (June 25–27 IST) ──────────────────────────
  // Day A · Slot 1 · 12:00 ET = 21:30 IST (June 25) · GEHA Field at Arrowhead, Kansas City
  f([49, "USA",        "USA", "Türkiye",   "TUR", "Group D", "2026-06-25T21:30:00+05:30", "GEHA Field at Arrowhead","Kansas City"]),
  f([50, "Germany",    "GER", "Ecuador",   "ECU", "Group E", "2026-06-25T21:30:00+05:30", "GEHA Field at Arrowhead","Kansas City"]),
  f([51, "Netherlands","NED", "Tunisia",   "TUN", "Group F", "2026-06-25T21:30:00+05:30", "GEHA Field at Arrowhead","Kansas City"]),

  // Day A · Slot 2 · 15:00 ET = 00:30 IST (June 26) · BMO Field, Toronto
  f([52, "Mexico",     "MEX", "Czechia",   "CZE", "Group A", "2026-06-26T00:30:00+05:30", "BMO Field",             "Toronto"]),
  f([53, "Canada",     "CAN", "Switzerland","SUI","Group B", "2026-06-26T00:30:00+05:30", "BMO Field",             "Toronto"]),
  f([54, "Brazil",     "BRA", "Scotland",  "SCO", "Group C", "2026-06-26T00:30:00+05:30", "BMO Field",             "Toronto"]),

  // Day A · Slot 3 · 18:00 ET = 03:30 IST (June 26) · BC Place, Vancouver
  f([55, "Belgium",    "BEL", "New Zealand","NZL","Group G", "2026-06-26T03:30:00+05:30", "BC Place",              "Vancouver"]),
  f([56, "Spain",      "ESP", "Uruguay",   "URU", "Group H", "2026-06-26T03:30:00+05:30", "BC Place",              "Vancouver"]),
  f([57, "France",     "FRA", "Norway",    "NOR", "Group I", "2026-06-26T03:30:00+05:30", "BC Place",              "Vancouver"]),

  // Day A · Slot 4 · 20:00 ET = 05:30 IST (June 26) · Levi's Stadium, San Francisco
  f([58, "Argentina",  "ARG", "Jordan",    "JOR", "Group J", "2026-06-26T05:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([59, "Portugal",   "POR", "Colombia",  "COL", "Group K", "2026-06-26T05:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([60, "England",    "ENG", "Panama",    "PAN", "Group L", "2026-06-26T05:30:00+05:30", "Levi's Stadium",        "San Francisco"]),

  // Day B · Slot 1 · 12:00 ET = 21:30 IST (June 26) · Lumen Field, Seattle
  f([61, "Paraguay",   "PAR", "Australia", "AUS", "Group D", "2026-06-26T21:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([62, "Curaçao",    "CUW", "Côte d'Ivoire","CIV","Group E","2026-06-26T21:30:00+05:30","Lumen Field",           "Seattle"]),
  f([63, "Japan",      "JPN", "Sweden",    "SWE", "Group F", "2026-06-26T21:30:00+05:30", "Lumen Field",           "Seattle"]),

  // Day B · Slot 2 · 15:00 ET = 00:30 IST (June 27) · SoFi Stadium, Los Angeles
  f([64, "South Africa","RSA","Korea Republic","KOR","Group A","2026-06-27T00:30:00+05:30","SoFi Stadium",          "Los Angeles"]),
  f([65, "Bosnia & Herzegovina","BIH","Qatar","QAT","Group B","2026-06-27T00:30:00+05:30","SoFi Stadium",          "Los Angeles"]),
  f([66, "Morocco",    "MAR", "Haiti",     "HAI", "Group C", "2026-06-27T00:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),

  // Day B · Slot 3 · 18:00 ET = 03:30 IST (June 27) · Hard Rock Stadium, Miami
  f([67, "Egypt",      "EGY", "IR Iran",   "IRN", "Group G", "2026-06-27T03:30:00+05:30", "Hard Rock Stadium",     "Miami"]),
  f([68, "Cabo Verde", "CPV", "Saudi Arabia","KSA","Group H","2026-06-27T03:30:00+05:30", "Hard Rock Stadium",     "Miami"]),
  f([69, "Senegal",    "SEN", "Iraq",      "IRQ", "Group I", "2026-06-27T03:30:00+05:30", "Hard Rock Stadium",     "Miami"]),

  // Day B · Slot 4 · 20:00 ET = 05:30 IST (June 27) · AT&T Stadium, Dallas
  f([70, "Algeria",    "ALG", "Austria",   "AUT", "Group J", "2026-06-27T05:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([71, "Congo DR",   "COD", "Uzbekistan","UZB", "Group K", "2026-06-27T05:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([72, "Croatia",    "CRO", "Ghana",     "GHA", "Group L", "2026-06-27T05:30:00+05:30", "AT&T Stadium",          "Dallas"]),
].sort((a, b) => new Date(a.dateIST).getTime() - new Date(b.dateIST).getTime());

// Re-id after sort so IDs run 1..72 in chronological order (1 is the opening match)
STATIC_FIXTURES.forEach((fix, i) => { fix.id = i + 1; });

export const STATIC_GROUPS: StaticGroup[] = GROUPS;

export default STATIC_GROUPS;
