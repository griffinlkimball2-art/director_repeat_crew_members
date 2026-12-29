const DV = "Quentin Tarantino";
const TITLE = "Quentin Tarantino's Films by Major Crew Members";

// each color is [light mode, dark mode]
const COLORS = {
  bg: ["#f3c614", "#171204"],
  bg2: ["#fcebaa", "#2b230b"],
  ink: ["#171204", "#fbeeb5"],
  soft: ["#4a3a05", "#d8c26c"],
  dot: ["#171204", "#f3c614"],
  on: ["#fcebaa", "#171204"],
  line: ["#17120445", "#fbeeb533"],
};

// sentences shown under a role in the dropdown
const NOTES = {
  "Writer": "Tarantino wrote every screenplay himself.",
  "Composer": "Tarantino never used the same composer twice, and seven of his films have nobody officially credited.",
  "Cinematographer": "Tarantino shot Death Proof himself.",
};

// films, oldest first: title, release year (USA), Letterboxd rating
const F = [
  ["Reservoir Dogs", 1992, 4.1],
  ["Pulp Fiction", 1994, 4.2],
  ["Jackie Brown", 1997, 3.9],
  ["Kill Bill: Vol. 1", 2003, 4.2],
  ["Kill Bill: Vol. 2", 2004, 4.1],
  ["Death Proof", 2007, 3.6],
  ["Inglourious Basterds", 2009, 4.4],
  ["Django Unchained", 2012, 4.3],
  ["The Hateful Eight", 2015, 4.0],
  ["Once Upon a Time... in Hollywood", 2019, 3.8],
];

// one line per film, same order as above; co-credits separated by |; DV is the director; 'NA' = nobody credited
const C = {
  "Top-Billed Actor": [
    "Harvey Keitel",                                // Reservoir Dogs
    "John Travolta",                                // Pulp Fiction
    "Pam Grier",                                    // Jackie Brown
    "Uma Thurman",                                  // Kill Bill: Vol. 1
    "Uma Thurman",                                  // Kill Bill: Vol. 2
    "Kurt Russell",                                 // Death Proof
    "Brad Pitt",                                    // Inglourious Basterds
    "Jamie Foxx",                                   // Django Unchained
    "Samuel L. Jackson",                            // The Hateful Eight
    "Leonardo DiCaprio",                            // Once Upon a Time... in Hollywood
  ],
  "Writer": [
    DV,                                             // Reservoir Dogs
    DV,                                             // Pulp Fiction
    DV,                                             // Jackie Brown
    DV,                                             // Kill Bill: Vol. 1
    DV,                                             // Kill Bill: Vol. 2
    DV,                                             // Death Proof
    DV,                                             // Inglourious Basterds
    DV,                                             // Django Unchained
    DV,                                             // The Hateful Eight
    DV,                                             // Once Upon a Time... in Hollywood
  ],
  "Composer": [
    "NA",                                           // Reservoir Dogs
    "NA",                                           // Pulp Fiction
    "NA",                                           // Jackie Brown
    "RZA",                                          // Kill Bill: Vol. 1
    "Robert Rodriguez",                             // Kill Bill: Vol. 2
    "NA",                                           // Death Proof
    "NA",                                           // Inglourious Basterds
    "NA",                                           // Django Unchained
    "Ennio Morricone",                              // The Hateful Eight
    "NA",                                           // Once Upon a Time... in Hollywood
  ],
  "Cinematographer": [
    "Andrzej Sekula",                               // Reservoir Dogs
    "Andrzej Sekula",                               // Pulp Fiction
    "Guillermo Navarro",                            // Jackie Brown
    "Robert Richardson",                            // Kill Bill: Vol. 1
    "Robert Richardson",                            // Kill Bill: Vol. 2
    DV,                                             // Death Proof
    "Robert Richardson",                            // Inglourious Basterds
    "Robert Richardson",                            // Django Unchained
    "Robert Richardson",                            // The Hateful Eight
    "Robert Richardson",                            // Once Upon a Time... in Hollywood
  ],
  "Editor": [
    "Sally Menke",                                  // Reservoir Dogs
    "Sally Menke",                                  // Pulp Fiction
    "Sally Menke",                                  // Jackie Brown
    "Sally Menke",                                  // Kill Bill: Vol. 1
    "Sally Menke",                                  // Kill Bill: Vol. 2
    "Sally Menke",                                  // Death Proof
    "Sally Menke",                                  // Inglourious Basterds
    "Fred Raskin",                                  // Django Unchained
    "Fred Raskin",                                  // The Hateful Eight
    "Fred Raskin",                                  // Once Upon a Time... in Hollywood
  ],
  "Casting Director": [
    "Ronnie Yeskel",                                // Reservoir Dogs
    "Ronnie Yeskel|Gary M. Zuckerbrod",                // Pulp Fiction
    "Jaki Brown|Robyn M. Mitchell",                    // Jackie Brown
    "Koko Maeda|Johanna Ray",                       // Kill Bill: Vol. 1
    "Koko Maeda|Johanna Ray",                       // Kill Bill: Vol. 2
    "Mary Vernieu",                                 // Death Proof
    "Johanna Ray|Jenny Jue|Simone Bär|Olivier Carbone",// Inglourious Basterds
    "Victoria Thomas",                              // Django Unchained
    "Victoria Thomas",                              // The Hateful Eight
    "Victoria Thomas",                              // Once Upon a Time... in Hollywood
  ],
  "Production Designer": [
    "David Wasco",                                  // Reservoir Dogs
    "David Wasco",                                  // Pulp Fiction
    "David Wasco",                                  // Jackie Brown
    "David Wasco|Yôhei Taneda",                     // Kill Bill: Vol. 1
    "David Wasco|Jiuping Cao",                      // Kill Bill: Vol. 2
    "Steve Joyner",                                 // Death Proof
    "David Wasco",                                  // Inglourious Basterds
    "J. Michael Riva",                              // Django Unchained
    "Yôhei Taneda",                                 // The Hateful Eight
    "Barbara Ling",                                 // Once Upon a Time... in Hollywood
  ],
  "Costume Designer": [
    "Betsy Heimann",                                // Reservoir Dogs
    "Betsy Heimann",                                // Pulp Fiction
    "Mary Claire Hannan",                           // Jackie Brown
    "Kumiko Ogawa|Catherine Marie Thomas",          // Kill Bill: Vol. 1
    "Kumiko Ogawa|Catherine Marie Thomas",          // Kill Bill: Vol. 2
    "Nina Proctor",                                 // Death Proof
    "Anna B. Sheppard",                                // Inglourious Basterds
    "Sharen Davis",                                 // Django Unchained
    "Courtney Hoffman",                             // The Hateful Eight
    "Arianne Phillips",                             // Once Upon a Time... in Hollywood
  ],
};

// Academy Awards for each film's pop-up; other = [wins, nominations] in every other category
const AWARDS = {
  "Reservoir Dogs": { wins: [], nominated: [], other: [0, 0] },
  "Pulp Fiction": { wins: ["Screenplay: Quentin Tarantino, Roger Avary"], nominated: ["Picture", "Director: Quentin Tarantino", "Actor/Actress: John Travolta", "Editing: Sally Menke"], other: [0, 2] },
  "Jackie Brown": { wins: [], nominated: [], other: [0, 1] },
  "Kill Bill: Vol. 1": { wins: [], nominated: [], other: [0, 0] },
  "Kill Bill: Vol. 2": { wins: [], nominated: [], other: [0, 0] },
  "Death Proof": { wins: [], nominated: [], other: [0, 0] },
  "Inglourious Basterds": { wins: [], nominated: ["Picture", "Director: Quentin Tarantino", "Screenplay: Quentin Tarantino", "Cinematography: Robert Richardson", "Editing: Sally Menke"], other: [1, 3] },
  "Django Unchained": { wins: ["Screenplay: Quentin Tarantino"], nominated: ["Picture", "Cinematography: Robert Richardson"], other: [1, 2] },
  "The Hateful Eight": { wins: ["Score: Ennio Morricone"], nominated: ["Cinematography: Robert Richardson"], other: [0, 1] },
  "Once Upon a Time... in Hollywood": { wins: ["Production Design: Barbara Ling"], nominated: ["Picture", "Director: Quentin Tarantino", "Actor/Actress: Leonardo DiCaprio", "Screenplay: Quentin Tarantino", "Cinematography: Robert Richardson", "Costume Design: Arianne Phillips"], other: [1, 3] },
};
