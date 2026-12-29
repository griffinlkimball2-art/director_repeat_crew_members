const DV = "Christopher Nolan";
const TITLE = "Christopher Nolan's Films by Major Crew Members";

// each color is [light mode, dark mode]
const COLORS = {
  bg: ["#a7adb1", "#1d2327"],
  bg2: ["#dfe3e5", "#2b3338"],
  ink: ["#101518", "#e9eef0"],
  soft: ["#2f383d", "#b3bdc2"],
  dot: ["#101518", "#a7adb1"],
  on: ["#dfe3e5", "#101518"],
  line: ["#10151845", "#e9eef033"],
};

// sentences shown under a role in the dropdown
const NOTES = {
  "Writer": "Nolan has a writing credit on every film except Insomnia.",
  "Cinematographer": "Nolan shot Following himself.",
  "Editor": "Nolan shares the credit on Following.",
};

// films, oldest first: title, release year (USA), Letterboxd rating
const F = [
  ["Following", 1999, 3.5],
  ["Memento", 2001, 4.2],
  ["Insomnia", 2002, 3.6],
  ["Batman Begins", 2005, 3.9],
  ["The Prestige", 2006, 4.3],
  ["The Dark Knight", 2008, 4.5],
  ["Inception", 2010, 4.2],
  ["The Dark Knight Rises", 2012, 3.8],
  ["Interstellar", 2014, 4.5],
  ["Dunkirk", 2017, 3.8],
  ["Tenet", 2020, 3.5],
  ["Oppenheimer", 2023, 4.2],
  ["The Odyssey", 2026, 4.3],
];

// one line per film, same order as above; co-credits separated by |; DV is the director; 'NA' = nobody credited
const C = {
  "Top-Billed Actor": [
    "Jeremy Theobald",                              // Following
    "Guy Pearce",                                   // Memento
    "Al Pacino",                                    // Insomnia
    "Christian Bale",                               // Batman Begins
    "Hugh Jackman",                                 // The Prestige
    "Christian Bale",                               // The Dark Knight
    "Leonardo DiCaprio",                            // Inception
    "Christian Bale",                               // The Dark Knight Rises
    "Matthew McConaughey",                          // Interstellar
    "Fionn Whitehead",                              // Dunkirk
    "John David Washington",                        // Tenet
    "Cillian Murphy",                               // Oppenheimer
    "Matt Damon",                                   // The Odyssey
  ],
  "Writer": [
    DV,                                             // Following
    DV,                                             // Memento
    "Hillary Seitz",                                // Insomnia
    "David S. Goyer|" + DV,                            // Batman Begins
    "Jonathan Nolan|" + DV,                         // The Prestige
    "Jonathan Nolan|" + DV,                         // The Dark Knight
    DV,                                             // Inception
    "Jonathan Nolan|" + DV,                         // The Dark Knight Rises
    "Jonathan Nolan|" + DV,                         // Interstellar
    DV,                                             // Dunkirk
    DV,                                             // Tenet
    DV,                                             // Oppenheimer
    DV,                                             // The Odyssey
  ],
  "Composer": [
    "David Julyan",                                 // Following
    "David Julyan",                                 // Memento
    "David Julyan",                                 // Insomnia
    "Hans Zimmer|James Newton Howard",              // Batman Begins
    "David Julyan",                                 // The Prestige
    "Hans Zimmer|James Newton Howard",              // The Dark Knight
    "Hans Zimmer",                                  // Inception
    "Hans Zimmer",                                  // The Dark Knight Rises
    "Hans Zimmer",                                  // Interstellar
    "Hans Zimmer",                                  // Dunkirk
    "Ludwig Göransson",                             // Tenet
    "Ludwig Göransson",                             // Oppenheimer
    "Ludwig Göransson",                             // The Odyssey
  ],
  "Cinematographer": [
    DV,                                             // Following
    "Wally Pfister",                                // Memento
    "Wally Pfister",                                // Insomnia
    "Wally Pfister",                                // Batman Begins
    "Wally Pfister",                                // The Prestige
    "Wally Pfister",                                // The Dark Knight
    "Wally Pfister",                                // Inception
    "Wally Pfister",                                // The Dark Knight Rises
    "Hoyte van Hoytema",                            // Interstellar
    "Hoyte van Hoytema",                            // Dunkirk
    "Hoyte van Hoytema",                            // Tenet
    "Hoyte van Hoytema",                            // Oppenheimer
    "Hoyte van Hoytema",                            // The Odyssey
  ],
  "Editor": [
    "Gareth Heal|" + DV,                            // Following
    "Dody Dorn",                                    // Memento
    "Dody Dorn",                                    // Insomnia
    "Lee Smith",                                    // Batman Begins
    "Lee Smith",                                    // The Prestige
    "Lee Smith",                                    // The Dark Knight
    "Lee Smith",                                    // Inception
    "Lee Smith",                                    // The Dark Knight Rises
    "Lee Smith",                                    // Interstellar
    "Lee Smith",                                    // Dunkirk
    "Jennifer Lame",                                // Tenet
    "Jennifer Lame",                                // Oppenheimer
    "Jennifer Lame",                                // The Odyssey
  ],
  "Casting Director": [
    "NA",                                           // Following
    "John Papsidera",                               // Memento
    "Marci Liroff",                                 // Insomnia
    "John Papsidera|Lucinda Syson",                 // Batman Begins
    "John Papsidera",                               // The Prestige
    "John Papsidera",                               // The Dark Knight
    "John Papsidera",                               // Inception
    "John Papsidera|Toby Whale",                    // The Dark Knight Rises
    "John Papsidera",                               // Interstellar
    "John Papsidera|Toby Whale",                    // Dunkirk
    "John Papsidera",                               // Tenet
    "John Papsidera",                               // Oppenheimer
    "John Papsidera",                               // The Odyssey
  ],
  "Production Designer": [
    "NA",                                           // Following
    "Patti Podesta",                                // Memento
    "Nathan Crowley",                               // Insomnia
    "Nathan Crowley",                               // Batman Begins
    "Nathan Crowley",                               // The Prestige
    "Nathan Crowley",                               // The Dark Knight
    "Guy Hendrix Dyas",                             // Inception
    "Nathan Crowley|Kevin Kavanaugh",               // The Dark Knight Rises
    "Nathan Crowley",                               // Interstellar
    "Nathan Crowley",                               // Dunkirk
    "Nathan Crowley",                               // Tenet
    "Ruth De Jong",                                 // Oppenheimer
    "Ruth De Jong",                                 // The Odyssey
  ],
  "Costume Designer": [
    "NA",                                           // Following
    "Cindy Evans",                                  // Memento
    "Tish Monaghan",                                // Insomnia
    "Lindy Hemming",                                // Batman Begins
    "Joan Bergin",                                  // The Prestige
    "Lindy Hemming",                                // The Dark Knight
    "Jeffrey Kurland",                              // Inception
    "Lindy Hemming",                                // The Dark Knight Rises
    "Mary Zophres",                                 // Interstellar
    "Jeffrey Kurland",                              // Dunkirk
    "Jeffrey Kurland",                              // Tenet
    "Ellen Mirojnick",                              // Oppenheimer
    "Ellen Mirojnick",                              // The Odyssey
  ],
};

// Academy Awards for each film's pop-up; other = [wins, nominations] in every other category
const AWARDS = {
  "Following": { wins: [], nominated: [], other: [0, 0] },
  "Memento": { wins: [], nominated: ["Screenplay: Christopher Nolan, Jonathan Nolan", "Editing: Dody Dorn"], other: [0, 0] },
  "Insomnia": { wins: [], nominated: [], other: [0, 0] },
  "Batman Begins": { wins: [], nominated: ["Cinematography: Wally Pfister"], other: [0, 0] },
  "The Prestige": { wins: [], nominated: ["Cinematography: Wally Pfister", "Production Design: Nathan Crowley"], other: [0, 0] },
  "The Dark Knight": { wins: [], nominated: ["Cinematography: Wally Pfister", "Editing: Lee Smith", "Production Design: Nathan Crowley"], other: [2, 5] },
  "Inception": { wins: ["Cinematography: Wally Pfister"], nominated: ["Picture", "Screenplay: Christopher Nolan", "Score: Hans Zimmer", "Production Design: Guy Hendrix Dyas"], other: [3, 3] },
  "The Dark Knight Rises": { wins: [], nominated: [], other: [0, 0] },
  "Interstellar": { wins: [], nominated: ["Score: Hans Zimmer", "Production Design: Nathan Crowley"], other: [1, 3] },
  "Dunkirk": { wins: ["Editing: Lee Smith"], nominated: ["Picture", "Director: Christopher Nolan", "Score: Hans Zimmer", "Cinematography: Hoyte van Hoytema", "Production Design: Nathan Crowley"], other: [2, 2] },
  "Tenet": { wins: [], nominated: ["Production Design: Nathan Crowley"], other: [1, 1] },
  "Oppenheimer": { wins: ["Picture", "Director: Christopher Nolan", "Actor/Actress: Cillian Murphy", "Score: Ludwig Göransson", "Cinematography: Hoyte van Hoytema", "Editing: Jennifer Lame"], nominated: ["Screenplay: Christopher Nolan", "Production Design: Ruth De Jong", "Costume Design: Ellen Mirojnick"], other: [1, 4] },
  "The Odyssey": "TBA",
};
