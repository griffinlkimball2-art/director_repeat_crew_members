const DV = "Stanley Kubrick";
const TITLE = "Stanley Kubrick's Films by Major Crew Members";

// each color is [light mode, dark mode]
const COLORS = {
  bg: ["#62b8ab", "#081816"],
  bg2: ["#d5eee9", "#122926"],
  ink: ["#071a18", "#dcf2ee"],
  soft: ["#123b36", "#9ccac3"],
  dot: ["#071a18", "#62b8ab"],
  on: ["#d5eee9", "#081816"],
  line: ["#071a1845", "#dcf2ee33"],
};

// sentences shown under a role in the dropdown
const NOTES = {
  "Writer": "Kubrick has a screenplay credit on nine of his films, and nobody else has one on more than one.",
  "Composer": "Nobody is officially credited as composer on 2001: A Space Odyssey or Barry Lyndon.",
  "Cinematographer": "Kubrick shot his first two films himself.",
  "Editor": "Kubrick edited his first two films himself.",
};

// films, oldest first: title, release year (USA), Letterboxd rating
const F = [
  ["Fear and Desire", 1953, 2.4],
  ["Killer's Kiss", 1955, 3.1],
  ["The Killing", 1956, 4.0],
  ["Paths of Glory", 1957, 4.4],
  ["Spartacus", 1960, 3.9],
  ["Lolita", 1962, 3.4],
  ["Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb", 1964, 4.3],
  ["2001: A Space Odyssey", 1968, 4.2],
  ["A Clockwork Orange", 1971, 4.1],
  ["Barry Lyndon", 1975, 4.4],
  ["The Shining", 1980, 4.2],
  ["Full Metal Jacket", 1987, 4.2],
  ["Eyes Wide Shut", 1999, 4.0],
];

// one line per film, same order as above; co-credits separated by |; DV is the director; 'NA' = nobody credited
const C = {
  "Top-Billed Actor": [
    "Frank Silvera",                                // Fear and Desire
    "Frank Silvera",                                // Killer's Kiss
    "Sterling Hayden",                              // The Killing
    "Kirk Douglas",                                 // Paths of Glory
    "Kirk Douglas",                                 // Spartacus
    "James Mason",                                  // Lolita
    "Peter Sellers",                                // Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb
    "Keir Dullea",                                  // 2001: A Space Odyssey
    "Malcolm McDowell",                             // A Clockwork Orange
    "Ryan O'Neal",                                  // Barry Lyndon
    "Jack Nicholson",                               // The Shining
    "Matthew Modine",                               // Full Metal Jacket
    "Tom Cruise",                                   // Eyes Wide Shut
  ],
  "Writer": [
    "Howard Sackler",                               // Fear and Desire
    "NA",                                           // Killer's Kiss
    DV,                                             // The Killing
    "Calder Willingham|Jim Thompson|" + DV,         // Paths of Glory
    "Dalton Trumbo",                                // Spartacus
    "Vladimir Nabokov",                             // Lolita
    "Terry Southern|Peter George|" + DV,            // Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb
    "Arthur C. Clarke|" + DV,                       // 2001: A Space Odyssey
    DV,                                             // A Clockwork Orange
    DV,                                             // Barry Lyndon
    "Diane Johnson|" + DV,                          // The Shining
    "Michael Herr|Gustav Hasford|" + DV,            // Full Metal Jacket
    "Frederic Raphael|" + DV,                       // Eyes Wide Shut
  ],
  "Composer": [
    "Gerald Fried",                                 // Fear and Desire
    "Gerald Fried",                                 // Killer's Kiss
    "Gerald Fried",                                 // The Killing
    "Gerald Fried",                                 // Paths of Glory
    "Alex North",                                   // Spartacus
    "Nelson Riddle",                                // Lolita
    "Laurie Johnson",                               // Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb
    "NA",                                           // 2001: A Space Odyssey
    "Wendy Carlos",                                 // A Clockwork Orange
    "NA",                                           // Barry Lyndon
    "Wendy Carlos|Rachel Elkind",                   // The Shining
    "Vivian Kubrick",                               // Full Metal Jacket
    "Jocelyn Pook",                                 // Eyes Wide Shut
  ],
  "Cinematographer": [
    DV,                                             // Fear and Desire
    DV,                                             // Killer's Kiss
    "Lucien Ballard",                               // The Killing
    "Georg Krause",                                 // Paths of Glory
    "Russell Metty",                                // Spartacus
    "Oswald Morris",                                // Lolita
    "Gilbert Taylor",                               // Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb
    "Geoffrey Unsworth",                            // 2001: A Space Odyssey
    "John Alcott",                                  // A Clockwork Orange
    "John Alcott",                                  // Barry Lyndon
    "John Alcott",                                  // The Shining
    "Douglas Milsome",                              // Full Metal Jacket
    "Larry Smith",                                  // Eyes Wide Shut
  ],
  "Editor": [
    DV,                                             // Fear and Desire
    DV,                                             // Killer's Kiss
    "Betty Steinberg",                              // The Killing
    "Eva Kroll",                                    // Paths of Glory
    "Robert Lawrence",                              // Spartacus
    "Anthony Harvey",                               // Lolita
    "Anthony Harvey",                               // Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb
    "Ray Lovejoy",                                  // 2001: A Space Odyssey
    "Bill Butler",                                  // A Clockwork Orange
    "Tony Lawson",                                  // Barry Lyndon
    "Ray Lovejoy",                                  // The Shining
    "Martin Hunter",                                // Full Metal Jacket
    "Nigel Galt",                                   // Eyes Wide Shut
  ],
  "Casting Director": [
    "NA",                                           // Fear and Desire
    "NA",                                           // Killer's Kiss
    "NA",                                           // The Killing
    "NA",                                           // Paths of Glory
    "NA",                                           // Spartacus
    "James Liggat",                                 // Lolita
    "NA",                                           // Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb
    "NA",                                           // 2001: A Space Odyssey
    "James Liggat",                                 // A Clockwork Orange
    "James Liggat",                                 // Barry Lyndon
    "James Liggat",                                 // The Shining
    "Leon Vitali",                                  // Full Metal Jacket
    "Leon Vitali|Denise Chamian",                   // Eyes Wide Shut
  ],
  "Production Designer": [
    "NA",                                           // Fear and Desire
    "NA",                                           // Killer's Kiss
    "NA",                                           // The Killing
    "NA",                                           // Paths of Glory
    "Alexander Golitzen",                           // Spartacus
    "NA",                                           // Lolita
    "Ken Adam",                                     // Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb
    "Ernest Archer|Harry Lange|Anthony Masters",    // 2001: A Space Odyssey
    "John Barry",                                   // A Clockwork Orange
    "Ken Adam",                                     // Barry Lyndon
    "Roy Walker",                                   // The Shining
    "Anton Furst",                                  // Full Metal Jacket
    "Roy Walker|Leslie Tomkins",                    // Eyes Wide Shut
  ],
  "Costume Designer": [
    "NA",                                           // Fear and Desire
    "NA",                                           // Killer's Kiss
    "NA",                                           // The Killing
    "Ilse Dubois",                                  // Paths of Glory
    "Valles",                                       // Spartacus
    "NA",                                           // Lolita
    "NA",                                           // Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb
    "Hardy Amies",                                  // 2001: A Space Odyssey
    "Milena Canonero",                              // A Clockwork Orange
    "Milena Canonero|Ulla-Britt Söderlund",         // Barry Lyndon
    "Milena Canonero",                              // The Shining
    "Keith Denny",                                  // Full Metal Jacket
    "Marit Allen",                                  // Eyes Wide Shut
  ],
};

// Academy Awards for each film's pop-up; other = [wins, nominations] in every other category
const AWARDS = {
  "Fear and Desire": { wins: [], nominated: [], other: [0, 0] },
  "Killer's Kiss": { wins: [], nominated: [], other: [0, 0] },
  "The Killing": { wins: [], nominated: [], other: [0, 0] },
  "Paths of Glory": { wins: [], nominated: [], other: [0, 0] },
  "Spartacus": { wins: ["Cinematography: Russell Metty", "Production Design: Alexander Golitzen", "Costume Design: Valles, Bill Thomas"], nominated: ["Score: Alex North", "Editing: Robert Lawrence"], other: [1, 1] },
  "Lolita": { wins: [], nominated: ["Screenplay: Vladimir Nabokov"], other: [0, 0] },
  "Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb": { wins: [], nominated: ["Picture", "Director: Stanley Kubrick", "Actor/Actress: Peter Sellers", "Screenplay: Stanley Kubrick, Terry Southern, Peter George"], other: [0, 0] },
  "2001: A Space Odyssey": { wins: [], nominated: ["Director: Stanley Kubrick", "Screenplay: Stanley Kubrick, Arthur C. Clarke", "Production Design: Ernest Archer, Harry Lange, Anthony Masters"], other: [1, 1] },
  "A Clockwork Orange": { wins: [], nominated: ["Picture", "Director: Stanley Kubrick", "Screenplay: Stanley Kubrick", "Editing: Bill Butler"], other: [0, 0] },
  "Barry Lyndon": { wins: ["Score: Leonard Rosenman", "Cinematography: John Alcott", "Production Design: Ken Adam", "Costume Design: Milena Canonero, Ulla-Britt Söderlund"], nominated: ["Picture", "Director: Stanley Kubrick", "Screenplay: Stanley Kubrick"], other: [0, 0] },
  "The Shining": { wins: [], nominated: [], other: [0, 0] },
  "Full Metal Jacket": { wins: [], nominated: ["Screenplay: Stanley Kubrick, Michael Herr, Gustav Hasford"], other: [0, 0] },
  "Eyes Wide Shut": { wins: [], nominated: [], other: [0, 0] },
};
