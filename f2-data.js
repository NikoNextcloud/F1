// Архив на сезон 2026. Източник за крайното класиране и календара: FIA Formula 2.

const F2_META = {
    lastUpdated: "2026-12-07 08:21 UTC (FIA)",
    source: "fiaformula2.com"
};

// Цветова тема по отбори (индикативна, не официални лога — F2 няма
// вградени графики в проекта както F1 отборите).
const f2TeamTheme = {
    invicta:        { color: "#0ea5e9", dark: "#075985", bright: "#7dd3fc" },
    hitech:         { color: "#64748b", dark: "#1e293b", bright: "#cbd5e1" },
    campos:         { color: "#ff3b3b", dark: "#7a0000", bright: "#ff8080" },
    dams:           { color: "#f43f5e", dark: "#7f1d2b", bright: "#fb7185" },
    mp_motorsport:  { color: "#ff8a00", dark: "#7a3d00", bright: "#ffb057" },
    prema:          { color: "#b91c1c", dark: "#450a0a", bright: "#f87171" },
    rodin:          { color: "#7c3aed", dark: "#3b1370", bright: "#a78bfa" },
    art:            { color: "#22c55e", dark: "#14532d", bright: "#86efac" },
    aix:            { color: "#ec4899", dark: "#831843", bright: "#f9a8d4" },
    van_amersfoort: { color: "#14b8a6", dark: "#134e4a", bright: "#5eead4" },
    trident:        { color: "#eab308", dark: "#713f12", bright: "#fde047" }
};

const F2_TEAM_NAMES = {
    invicta: "Invicta Racing",
    hitech: "Hitech",
    campos: "Campos Racing",
    dams: "DAMS Lucas Oil",
    mp_motorsport: "MP Motorsport",
    prema: "PREMA Racing",
    rodin: "Rodin Motorsport",
    art: "ART Grand Prix",
    aix: "AIX Racing",
    van_amersfoort: "Van Amersfoort Racing",
    trident: "TRIDENT"
};

// Класиране на пилотите (точки към Кръг 6 — Шпилберг)
const F2_DRIVERS = [
    { pos: 4,  name: "Gabriele Minì",             nationality: "Italian",    teamId: "mp_motorsport",  number: 9,  points: 183 },
    { pos: 2,  name: "Nikola Tsolov",              nationality: "Bulgarian",  teamId: "campos",         number: 6,  points: 220 },
    { pos: 3,  name: "Rafael Câmara",              nationality: "Brazilian",  teamId: "invicta",        number: 1,  points: 207 },
    { pos: 1,  name: "Alexander Dunne",            nationality: "Irish",      teamId: "rodin",          number: 15, points: 242 },
    { pos: 5,  name: "Noel León",                  nationality: "Mexican",    teamId: "campos",         number: 5,  points: 168 },
    { pos: 6,  name: "Dino Beganovic",             nationality: "Swedish",    teamId: "dams",           number: 7,  points: 161 },
    { pos: 7,  name: "Martinius Stenshorne",       nationality: "Norwegian",  teamId: "rodin",          number: 14, points: 118 },
    { pos: 8,  name: "Laurens van Hoepen",         nationality: "Dutch",      teamId: "trident",        number: 24, points: 106 },
    { pos: 10,  name: "Kush Maini",                 nationality: "Indian",     teamId: "art",            number: 16, points: 94 },
    { pos: 11, name: "Ritomo Miyata",              nationality: "Japanese",   teamId: "hitech",         number: 3,  points: 86 },
    { pos: 17, name: "Sebastián Montoya",          nationality: "Colombian",  teamId: "prema",          number: 11, points: 34 },
    { pos: 13, name: "Oliver Goethe",              nationality: "German",     teamId: "mp_motorsport",  number: 10, points: 56 },
    { pos: 9, name: "Joshua Dürksen",             nationality: "Paraguayan", teamId: "invicta",        number: 2,  points: 105 },
    { pos: 12, name: "Tasanapol Inthraphuvasak",   nationality: "Thai",       teamId: "art",            number: 17, points: 77 },
    { pos: 19, name: "Colton Herta",               nationality: "American",   teamId: "hitech",         number: 4,  points: 26 },
    { pos: 14, name: "John Bennett",               nationality: "British",    teamId: "trident",        number: 25, points: 50 },
    { pos: 16, name: "Roman Bilinski",             nationality: "Polish",     teamId: "dams",           number: 8,  points: 36 },
    { pos: 21, name: "Nico Varrone",               nationality: "Argentine",  teamId: "van_amersfoort", number: 22, points: 15 },
    { pos: 18, name: "Emerson Fittipaldi",         nationality: "Brazilian",  teamId: "aix",            number: 20, points: 28 },
    { pos: 22, name: "Cian Shields",                nationality: "British",   teamId: "aix",            number: 21, points: 10 },
    { pos: 20, name: "Mari Boya",                  nationality: "Spanish",    teamId: "prema",          number: 12, points: 21 },
    { pos: 15, name: "Rafael Villagómez",          nationality: "Mexican",    teamId: "van_amersfoort", number: 23, points: 44 }
,
    { pos: 23, name: "Freddie Slater", nationality: "British", points: 7 },
    { pos: 24, name: "Hiyu Yamakoshi", nationality: "Japanese", points: 2 },
    { pos: 25, name: "Ugo Ugochukwu", nationality: "American", points: 2 },
    { pos: 26, name: "Nicola Lacorte", nationality: "Italian", points: 0 },
    { pos: 27, name: "Tuukka Taponen", nationality: "Finnish", points: 0 },
    { pos: 28, name: "Nicolás Pino", nationality: "Chilean", points: 0 }
].map(d => ({ ...d, team: F2_TEAM_NAMES[d.teamId] }));

// Класиране на отборите
const F2_TEAMS = [
    { pos: 1,  teamId: "campos",         points: 388 },
    { pos: 4,  teamId: "mp_motorsport",  points: 239 },
    { pos: 2,  teamId: "rodin",          points: 360 },
    { pos: 3,  teamId: "invicta",        points: 319 },
    { pos: 5,  teamId: "dams",           points: 201 },
    { pos: 6,  teamId: "art",            points: 171 },
    { pos: 7,  teamId: "trident",        points: 156 },
    { pos: 8,  teamId: "hitech",         points: 112 },
    { pos: 10,  teamId: "prema",          points: 51 },
    { pos: 9, teamId: "van_amersfoort", points: 63 },
    { pos: 11, teamId: "aix",            points: 38 }
].map(t => ({ ...t, name: F2_TEAM_NAMES[t.teamId] }));

// Официални уикенди и резултати за 2026 г.
const F2_CALENDAR = [
    { round: 1,  name: "Австралия",       circuitName: "Albert Park Circuit",             locality: "Мелбърн",   country: "Australia",   circuitId: "albert_park",   sprintDate: "2026-03-07", featureDate: "2026-03-08" },
    { round: 2,  name: "Маями",           circuitName: "Miami International Autodrome",   locality: "Маями",     country: "USA",          circuitId: "miami",         sprintDate: "2026-05-02", featureDate: "2026-05-03" },
    { round: 3,  name: "Канада",          circuitName: "Circuit Gilles Villeneuve",        locality: "Монреал",   country: "Canada",       circuitId: "villeneuve",    sprintDate: "2026-05-23", featureDate: "2026-05-24" },
    { round: 4,  name: "Монако",          circuitName: "Circuit de Monaco",                locality: "Монако",    country: "Monaco",       circuitId: "monaco",        weekendStart: "2026-06-04", sprintDate: "2026-06-06", featureDate: "2026-06-07" },
    { round: 5,  name: "Испания",         circuitName: "Circuit de Barcelona-Catalunya",   locality: "Монтмело",  country: "Spain",        circuitId: "catalunya",     sprintDate: "2026-06-13", featureDate: "2026-06-14" },
    { round: 6,  name: "Австрия",         circuitName: "Red Bull Ring",                    locality: "Шпилберг",  country: "Austria",      circuitId: "red_bull_ring", sprintDate: "2026-06-27", featureDate: "2026-06-28" },
    { round: 7,  name: "Великобритания",  circuitName: "Silverstone Circuit",              locality: "Силвърстоун", country: "UK",         circuitId: "silverstone",   sprintDate: "2026-07-04", featureDate: "2026-07-05" },
    { round: 8,  name: "Белгия",          circuitName: "Circuit de Spa-Francorchamps",     locality: "Ставло",    country: "Belgium",      circuitId: "spa",           sprintDate: "2026-07-18", featureDate: "2026-07-19" },
    { round: 9,  name: "Унгария",         circuitName: "Hungaroring",                      locality: "Мойород",   country: "Hungary",      circuitId: "hungaroring",   sprintDate: "2026-07-25", featureDate: "2026-07-26" },
    { round: 10, name: "Италия",          circuitName: "Monza Circuit",                    locality: "Монца",     country: "Italy",        circuitId: "monza",         sprintDate: "2026-09-05", featureDate: "2026-09-06" },
    { round: 11, name: "Мадрид",          circuitName: "Madring",                          locality: "Мадрид",    country: "Spain",        circuitId: "madring",       sprintDate: "2026-09-12", featureDate: "2026-09-13" },
    { round: 12, name: "Азербайджан",     circuitName: "Baku City Circuit",                locality: "Баку",      country: "Azerbaijan",   circuitId: "baku",          weekendStart: "2026-09-24", sprintDate: "2026-09-25", extraFeatureDate: "2026-09-25", featureDate: "2026-09-26" },
    { round: 13, name: "Катар",           circuitName: "Lusail International Circuit",     locality: "Лусаил",    country: "Qatar",        circuitId: "losail",        sprintDate: "2026-11-28", featureDate: "2026-11-29" },
    { round: 14, name: "Абу Даби",        circuitName: "Yas Marina Circuit",               locality: "Абу Даби",  country: "UAE",          circuitId: "yas_marina",    sprintDate: "2026-12-05", featureDate: "2026-12-06" }
].map((round, index) => ({ ...round, resultsUrl: "https://www.fiaformula2.com" + [
    "/en/racing/2026/melbourne",
    "/en/racing/2026/miami-gardens",
    "/en/racing/2026/montreal",
    "/en/racing/2026/monte-carlo",
    "/en/racing/2026/barcelona",
    "/en/racing/2026/spielberg",
    "/en/racing/2026/silverstone",
    "/en/racing/2026/spa-francorchamps",
    "/en/racing/2026/budapest",
    "/en/racing/2026/monza",
    "/en/racing/2026/madrid",
    "/en/racing/2026/baku",
    "/en/racing/2026/lusail",
    "/en/racing/2026/yas-marina",
][index] }));
