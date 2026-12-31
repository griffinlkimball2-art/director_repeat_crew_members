const DV = "Robert Eggers";
const TITLE = "Robert Eggers' Films by Major Crew Members";

// each color is [light mode, dark mode]
const COLORS = {
  bg: ["#b39bd6", "#190f24"],
  bg2: ["#e9e0f5", "#2a1b3b"],
  ink: ["#170f22", "#ece2f7"],
  soft: ["#3d2c56", "#bda9d8"],
  dot: ["#170f22", "#b39bd6"],
  on: ["#e9e0f5", "#190f24"],
  line: ["#170f2245", "#ece2f733"],
};

// sentences shown under a role in the dropdown
const NOTES = {
  "Top-Billed Actor": "Eggers has never had the same top-billed actor twice.",
  "Writer": "Eggers has a writing credit on all five of his films.",
};

// films, oldest first: title, release year (USA), Letterboxd rating
const F = [
  ["The Witch", 2016, 3.8],
  ["The Lighthouse", 2019, 4.0],
  ["The Northman", 2022, 3.8],
  ["Nosferatu", 2024, 3.6],
  ["Werwulf", 2026, 3.8],
];

// one line per film, same order as above; co-credits separated by |; DV is the director; 'NA' = nobody credited
const C = {
  "Top-Billed Actor": [
    "Anya Taylor-Joy",                              // The Witch
    "Robert Pattinson",                             // The Lighthouse
    "Alexander Skarsgård",                          // The Northman
    "Lily-Rose Depp",                               // Nosferatu
    "Aaron Taylor-Johnson",                         // Werwulf
  ],
  "Writer": [
    DV,                                             // The Witch
    "Max Eggers|" + DV,                             // The Lighthouse
    "Sjón|" + DV,                                   // The Northman
    DV,                                             // Nosferatu
    "Sjón|" + DV,                                   // Werwulf
  ],
  "Composer": [
    "Mark Korven",                                  // The Witch
    "Mark Korven",                                  // The Lighthouse
    "Robin Carolan|Sebastian Gainsborough",         // The Northman
    "Robin Carolan",                                // Nosferatu
    "Robin Carolan",                                // Werwulf
  ],
  "Cinematographer": [
    "Jarin Blaschke",                               // The Witch
    "Jarin Blaschke",                               // The Lighthouse
    "Jarin Blaschke",                               // The Northman
    "Jarin Blaschke",                               // Nosferatu
    "Jarin Blaschke",                               // Werwulf
  ],
  "Editor": [
    "Louise Ford",                                  // The Witch
    "Louise Ford",                                  // The Lighthouse
    "Louise Ford",                                  // The Northman
    "Louise Ford",                                  // Nosferatu
    "Louise Ford",                                  // Werwulf
  ],
  "Casting Director": [
    "Kharmel Cochrane|John Buchan|Jason Knight",    // The Witch
    "Kharmel Cochrane",                             // The Lighthouse
    "Kharmel Cochrane",                             // The Northman
    "Kharmel Cochrane",                             // Nosferatu
    "Kharmel Cochrane",                             // Werwulf
  ],
  "Production Designer": [
    "Craig Lathrop",                                // The Witch
    "Craig Lathrop",                                // The Lighthouse
    "Craig Lathrop",                                // The Northman
    "Craig Lathrop",                                // Nosferatu
    "Craig Lathrop",                                // Werwulf
  ],
  "Costume Designer": [
    "Linda Muir",                                   // The Witch
    "Linda Muir",                                   // The Lighthouse
    "Linda Muir",                                   // The Northman
    "Linda Muir",                                   // Nosferatu
    "Linda Muir",                                   // Werwulf
  ],
};

// Academy Awards for each film's pop-up; other = [wins, nominations] in every other category
const AWARDS = {
  "The Witch": { wins: [], nominated: [], other: [0, 0] },
  "The Lighthouse": { wins: [], nominated: ["Cinematography: Jarin Blaschke"], other: [0, 0] },
  "The Northman": { wins: [], nominated: [], other: [0, 0] },
  "Nosferatu": { wins: [], nominated: ["Cinematography: Jarin Blaschke", "Production Design: Craig Lathrop", "Costume Design: Linda Muir"], other: [0, 1] },
  "Werwulf": "TBA",
};
