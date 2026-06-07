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
  "Scotland": "🇸🇱",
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
  "England": "🇪🇬",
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
    { name: "Scotland", flag: "🇸🇱", code: "SCO" },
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
    { name: "England", flag: "🇪🇬", code: "ENG" },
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
// All times converted from ET to IST (ET + 9h 30m)
export const STATIC_FIXTURES: Fixture[] = [
  // MATCHDAY 1 — June 11-16, 2026
  f([1,  "Mexico",              "MEX", "South Africa",      "RSA", "Group A", "2026-06-12T00:30:00+05:30", "Estadio Azteca",        "Mexico City"]),
  f([2,  "Canada",              "CAN", "Bosnia & Herzegovina","BIH","Group B", "2026-06-13T00:30:00+05:30", "BMO Field",             "Toronto"]),
  f([3,  "Brazil",              "BRA", "Morocco",           "MAR", "Group C", "2026-06-13T00:30:00+05:30", "Estadio Azteca",        "Mexico City"]),
  f([4,  "USA",                 "USA", "Paraguay",          "PAR", "Group D", "2026-06-13T06:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([5,  "Haiti",               "HAI", "Scotland",          "SCO", "Group C", "2026-06-13T06:30:00+05:30", "Gillette Stadium",      "Boston"]),
  f([6,  "Australia",           "AUS", "Türkiye",           "TUR", "Group D", "2026-06-13T09:30:00+05:30", "BC Place",              "Vancouver"]),
  f([7,  "Germany",             "GER", "Curaçao",           "CUW", "Group E", "2026-06-13T22:30:00+05:30", "NRG Stadium",           "Houston"]),
  f([8,  "Qatar",               "QAT", "Switzerland",       "SUI", "Group B", "2026-06-14T00:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([9,  "Netherlands",         "NED", "Japan",             "JPN", "Group F", "2026-06-14T01:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([10, "Côte d'Ivoire",       "CIV", "Ecuador",           "ECU", "Group E", "2026-06-14T04:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([11, "Spain",               "ESP", "Cabo Verde",        "CPV", "Group H", "2026-06-14T21:30:00+05:30", "Mercedes-Benz Stadium", "Atlanta"]),
  f([12, "Saudi Arabia",        "KSA", "Uruguay",           "URU", "Group H", "2026-06-15T03:30:00+05:30", "Hard Rock Stadium",     "Miami"]),
  f([13, "Belgium",             "BEL", "Egypt",             "EGY", "Group G", "2026-06-15T00:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([14, "France",              "FRA", "Senegal",           "SEN", "Group I", "2026-06-15T00:30:00+05:30", "Gillette Stadium",      "Boston"]),
  f([15, "IR Iran",             "IRN", "New Zealand",       "NZL", "Group G", "2026-06-15T06:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([16, "Iraq",                "IRQ", "Norway",            "NOR", "Group I", "2026-06-15T03:30:00+05:30", "Arrowhead Stadium",     "Kansas City"]),
  f([17, "Korea Republic",      "KOR", "Czechia",           "CZE", "Group A", "2026-06-13T07:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([18, "Sweden",              "SWE", "Tunisia",           "TUN", "Group F", "2026-06-14T07:30:00+05:30", "Estadio BBVA",          "Monterrey"]),
  f([19, "Argentina",           "ARG", "Algeria",           "ALG", "Group J", "2026-06-16T06:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([20, "Austria",             "AUT", "Jordan",            "JOR", "Group J", "2026-06-15T09:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([21, "Ghana",               "GHA", "Panama",            "PAN", "Group L", "2026-06-16T04:30:00+05:30", "Mercedes-Benz Stadium", "Atlanta"]),
  f([22, "England",             "ENG", "Croatia",           "CRO", "Group L", "2026-06-16T01:30:00+05:30", "Lincoln Financial Field","Philadelphia"]),
  f([23, "Colombia",            "COL", "Congo DR",          "COD", "Group K", "2026-06-15T22:30:00+05:30", "Estadio Akron",         "Guadalajara"]),
  f([24, "Uzbekistan",          "UZB", "Colombia",          "COL", "Group K", "2026-06-17T07:30:00+05:30", "Estadio Akron",         "Guadalajara"]),
  f([25, "Czechia",             "CZE", "South Africa",      "RSA", "Group A", "2026-06-16T21:30:00+05:30", "Estadio Akron",         "Guadalajara"]),
  f([26, "Switzerland",         "SUI", "Bosnia & Herzegovina","BIH","Group B", "2026-06-17T00:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([27, "Portugal",            "POR", "Congo DR",          "COD", "Group K", "2026-06-17T22:30:00+05:30", "NRG Stadium",           "Houston"]),

  // MATCHDAY 2 — June 17-20, 2026
  f([28, "Canada",              "CAN", "Qatar",             "QAT", "Group B", "2026-06-18T03:30:00+05:30", "BMO Field",             "Toronto"]),
  f([29, "Mexico",              "MEX", "Korea Republic",    "KOR", "Group A", "2026-06-18T06:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([30, "Brazil",              "BRA", "Haiti",             "HAI", "Group C", "2026-06-18T06:00:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([31, "Scotland",            "SCO", "Morocco",           "MAR", "Group C", "2026-06-18T03:30:00+05:30", "MetLife Stadium",       "New York"]),
  f([32, "USA",                 "USA", "Turkey",            "TUR", "Group D", "2026-06-19T08:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([33, "USA",                 "USA", "Australia",         "AUS", "Group D", "2026-06-19T00:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([34, "Germany",             "GER", "Côte d'Ivoire",     "CIV", "Group E", "2026-06-18T21:30:00+05:30", "NRG Stadium",           "Houston"]),
  f([35, "Ecuador",             "ECU", "Curaçao",           "CUW", "Group E", "2026-06-19T05:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([36, "Japan",               "JPN", "Tunisia",           "TUN", "Group F", "2026-06-19T09:30:00+05:30", "Estadio BBVA",          "Monterrey"]),
  f([37, "Uruguay",             "URU", "Cabo Verde",        "CPV", "Group H", "2026-06-18T03:30:00+05:30", "Hard Rock Stadium",     "Miami"]),
  f([38, "Spain",               "ESP", "Saudi Arabia",      "KSA", "Group H", "2026-06-18T21:30:00+05:30", "Mercedes-Benz Stadium", "Atlanta"]),
  f([39, "New Zealand",         "NZL", "Egypt",             "EGY", "Group G", "2026-06-18T00:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([40, "Belgium",             "BEL", "IR Iran",           "IRN", "Group G", "2026-06-18T06:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([41, "Norway",              "NOR", "Senegal",           "SEN", "Group I", "2026-06-19T03:30:00+05:30", "Arrowhead Stadium",     "Kansas City"]),
  f([42, "France",              "FRA", "Iraq",              "IRQ", "Group I", "2026-06-20T02:30:00+05:30", "Gillette Stadium",      "Boston"]),
  f([43, "Argentina",           "ARG", "Austria",           "AUT", "Group J", "2026-06-19T22:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([44, "Jordan",              "JOR", "Algeria",           "ALG", "Group J", "2026-06-21T08:30:00+05:30", "Lincoln Financial Field","Philadelphia"]),
  f([45, "England",             "ENG", "Ghana",             "GHA", "Group L", "2026-06-20T01:30:00+05:30", "Lincoln Financial Field","Philadelphia"]),
  f([46, "Panama",              "PAN", "Croatia",           "CRO", "Group L", "2026-06-20T04:30:00+05:30", "Mercedes-Benz Stadium", "Atlanta"]),
  f([47, "Morocco",             "MAR", "Haiti",             "HAI", "Group C", "2026-06-15T22:30:00+05:30", "MetLife Stadium",       "New York"]),
  f([48, "Netherlands",         "NED", "Sweden",            "SWE", "Group F", "2026-06-20T07:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([49, "Switzerland",         "SUI", "Canada",            "CAN", "Group B", "2026-06-20T00:30:00+05:30", "BMO Field",             "Toronto"]),

  // MATCHDAY 3 — June 21-26, 2026
  f([50, "Scotland",            "SCO", "Brazil",            "BRA", "Group C", "2026-06-22T03:30:00+05:30", "MetLife Stadium",       "New York"]),
  f([51, "Haiti",               "HAI", "Morocco",           "MAR", "Group C", "2026-06-22T03:30:00+05:30", "Gillette Stadium",      "Boston"]),
  f([52, "Bosnia & Herzegovina","BIH", "Qatar",             "QAT", "Group B", "2026-06-22T00:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([53, "Czechia",             "CZE", "Mexico",            "MEX", "Group A", "2026-06-23T06:30:00+05:30", "Estadio Akron",         "Guadalajara"]),
  f([54, "Portugal",            "POR", "Uzbekistan",        "UZB", "Group K", "2026-06-23T06:30:00+05:30", "NRG Stadium",           "Houston"]),
  f([55, "Tunisia",             "TUN", "Netherlands",       "NED", "Group F", "2026-06-22T01:30:00+05:30", "Estadio BBVA",          "Monterrey"]),
  f([56, "Curaçao",             "CUW", "Côte d'Ivoire",     "CIV", "Group E", "2026-06-22T01:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([57, "Canada",              "CAN", "Bosnia & Herzegovina","BIH","Group B", "2026-06-23T04:30:00+05:30", "BMO Field",             "Toronto"]),
  f([58, "Paraguay",            "PAR", "Australia",         "AUS", "Group D", "2026-06-24T07:30:00+05:30", "BC Place",              "Vancouver"]),
  f([59, "Türkiye",             "TUR", "USA",               "USA", "Group D", "2026-06-24T07:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([60, "Ecuador",             "ECU", "Germany",           "GER", "Group E", "2026-06-24T07:30:00+05:30", "NRG Stadium",           "Houston"]),
  f([61, "Norway",              "NOR", "France",            "FRA", "Group I", "2026-06-23T20:30:00+05:30", "Arrowhead Stadium",     "Kansas City"]),
  f([62, "Japan",               "JPN", "Sweden",            "SWE", "Group F", "2026-06-24T20:30:00+05:30", "AT&T Stadium",          "Dallas"]),
  f([63, "Egypt",               "EGY", "IR Iran",           "IRN", "Group G", "2026-06-25T08:30:00+05:30", "Lumen Field",           "Seattle"]),
  f([64, "New Zealand",         "NZL", "Belgium",           "BEL", "Group G", "2026-06-25T08:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
  f([65, "Cabo Verde",          "CPV", "Saudi Arabia",      "KSA", "Group H", "2026-06-24T05:30:00+05:30", "Hard Rock Stadium",     "Miami"]),
  f([66, "Uruguay",             "URU", "Spain",             "ESP", "Group H", "2026-06-24T05:30:00+05:30", "Mercedes-Benz Stadium", "Atlanta"]),
  f([67, "Panama",              "PAN", "England",           "ENG", "Group L", "2026-06-26T02:30:00+05:30", "Lincoln Financial Field","Philadelphia"]),
  f([68, "Croatia",             "CRO", "Ghana",             "GHA", "Group L", "2026-06-26T02:30:00+05:30", "Mercedes-Benz Stadium", "Atlanta"]),
  f([69, "Jordan",              "JOR", "Argentina",         "ARG", "Group J", "2026-06-26T07:30:00+05:30", "Levi's Stadium",        "San Francisco"]),
  f([70, "Algeria",             "ALG", "Austria",           "AUT", "Group J", "2026-06-26T07:30:00+05:30", "Lincoln Financial Field","Philadelphia"]),
  f([71, "Colombia",            "COL", "Portugal",          "POR", "Group K", "2026-06-27T05:00:00+05:30", "Estadio Akron",         "Guadalajara"]),
  f([72, "Congo DR",            "COD", "Uzbekistan",        "UZB", "Group K", "2026-06-27T05:00:00+05:30", "NRG Stadium",           "Houston"]),
  f([73, "Senegal",             "SEN", "Iraq",              "IRQ", "Group I", "2026-06-27T02:30:00+05:30", "Gillette Stadium",      "Boston"]),
  f([74, "South Africa",        "RSA", "Korea Republic",    "KOR", "Group A", "2026-06-22T00:30:00+05:30", "SoFi Stadium",          "Los Angeles"]),
].sort((a, b) => new Date(a.dateIST).getTime() - new Date(b.dateIST).getTime());

// Keep only 72 fixtures and re-id after sort so IDs run 1..72 in chronological order
STATIC_FIXTURES.length = 72;
STATIC_FIXTURES.forEach((fix, i) => { fix.id = i + 1; });

export const STATIC_GROUPS: StaticGroup[] = GROUPS;

export default STATIC_GROUPS;
