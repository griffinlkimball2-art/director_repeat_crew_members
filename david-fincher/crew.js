const DV = "David Fincher";
const TITLE = "David Fincher's Films by Major Crew Members";

// each color is [light mode, dark mode]
const COLORS = {
  bg: ["#94ad62", "#10160c"],
  bg2: ["#e2ebcb", "#1e2816"],
  ink: ["#10170a", "#e6eed6"],
  soft: ["#2f3d1c", "#b0c094"],
  dot: ["#10170a", "#94ad62"],
  on: ["#e2ebcb", "#10160c"],
  line: ["#10170a45", "#e6eed633"],
};

// sentences shown under a role in the dropdown
const NOTES = {
  "Writer": "Fincher has no writing credits on his own films.",
};

// films, oldest first: title, release year (USA), Letterboxd rating
const F = [
  ["Alien³", 1992, 2.8],
  ["Se7en", 1995, 4.4],
  ["The Game", 1997, 3.8],
  ["Fight Club", 1999, 4.3],
  ["Panic Room", 2002, 3.5],
  ["Zodiac", 2007, 4.0],
  ["The Curious Case of Benjamin Button", 2008, 3.7],
  ["The Social Network", 2010, 3.9],
  ["The Girl with the Dragon Tattoo", 2011, 3.9],
  ["Gone Girl", 2014, 4.1],
  ["Mank", 2020, 3.3],
  ["The Killer", 2023, 3.4],
  ["The Further Mis-Adventures of Cliff Booth", 2026, 3.5],
];

// one line per film, same order as above; co-credits separated by |; DV is the director; 'NA' = nobody credited
const C = {
  "Top-Billed Actor": [
    "Sigourney Weaver",                             // Alien³
    "Morgan Freeman",                               // Se7en
    "Michael Douglas",                              // The Game
    "Edward Norton",                                // Fight Club
    "Jodie Foster",                                 // Panic Room
    "Jake Gyllenhaal",                              // Zodiac
    "Brad Pitt",                                    // The Curious Case of Benjamin Button
    "Jesse Eisenberg",                              // The Social Network
    "Daniel Craig",                                 // The Girl with the Dragon Tattoo
    "Ben Affleck",                                  // Gone Girl
    "Gary Oldman",                                  // Mank
    "Michael Fassbender",                           // The Killer
    "Brad Pitt",                                    // The Further Mis-Adventures of Cliff Booth
  ],
  "Writer": [
    "David Giler|Walter Hill|Larry Ferguson",       // Alien³
    "Andrew Kevin Walker",                          // Se7en
    "John Brancato|Michael Ferris",                 // The Game
    "Jim Uhls",                                     // Fight Club
    "David Koepp",                                  // Panic Room
    "James Vanderbilt",                             // Zodiac
    "Eric Roth",                                    // The Curious Case of Benjamin Button
    "Aaron Sorkin",                                 // The Social Network
    "Steven Zaillian",                              // The Girl with the Dragon Tattoo
    "Gillian Flynn",                                // Gone Girl
    "Jack Fincher",                                 // Mank
    "Andrew Kevin Walker",                          // The Killer
    "Quentin Tarantino",                            // The Further Mis-Adventures of Cliff Booth
  ],
  "Composer": [
    "Elliot Goldenthal",                            // Alien³
    "Howard Shore",                                 // Se7en
    "Howard Shore",                                 // The Game
    "The Dust Brothers",                            // Fight Club
    "Howard Shore",                                 // Panic Room
    "David Shire",                                  // Zodiac
    "Alexandre Desplat",                            // The Curious Case of Benjamin Button
    "Trent Reznor|Atticus Ross",                    // The Social Network
    "Trent Reznor|Atticus Ross",                    // The Girl with the Dragon Tattoo
    "Trent Reznor|Atticus Ross",                    // Gone Girl
    "Trent Reznor|Atticus Ross",                    // Mank
    "Trent Reznor|Atticus Ross",                    // The Killer
    "Trent Reznor|Atticus Ross",                    // The Further Mis-Adventures of Cliff Booth
  ],
  "Cinematographer": [
    "Alex Thomson",                                 // Alien³
    "Darius Khondji",                               // Se7en
    "Harris Savides",                               // The Game
    "Jeff Cronenweth",                              // Fight Club
    "Darius Khondji|Conrad W. Hall",                   // Panic Room
    "Harris Savides",                               // Zodiac
    "Claudio Miranda",                              // The Curious Case of Benjamin Button
    "Jeff Cronenweth",                              // The Social Network
    "Jeff Cronenweth",                              // The Girl with the Dragon Tattoo
    "Jeff Cronenweth",                              // Gone Girl
    "Erik Messerschmidt",                           // Mank
    "Erik Messerschmidt",                           // The Killer
    "Erik Messerschmidt",                           // The Further Mis-Adventures of Cliff Booth
  ],
  "Editor": [
    "Terry Rawlings",                               // Alien³
    "Richard Francis-Bruce",                        // Se7en
    "James Haygood",                                // The Game
    "James Haygood",                                // Fight Club
    "James Haygood|Angus Wall",                     // Panic Room
    "Angus Wall",                                   // Zodiac
    "Angus Wall|Kirk Baxter",                       // The Curious Case of Benjamin Button
    "Angus Wall|Kirk Baxter",                       // The Social Network
    "Angus Wall|Kirk Baxter",                       // The Girl with the Dragon Tattoo
    "Kirk Baxter",                                  // Gone Girl
    "Kirk Baxter",                                  // Mank
    "Kirk Baxter",                                  // The Killer
    "Kirk Baxter",                                  // The Further Mis-Adventures of Cliff Booth
  ],
  "Casting Director": [
    "Billy Hopkins|Priscilla John",                 // Alien³
    "Kerry Barden|Billy Hopkins|Suzanne Smith Crowley",// Se7en
    "Don Phillips",                                 // The Game
    "Laray Mayfield",                               // Fight Club
    "Laray Mayfield",                               // Panic Room
    "Laray Mayfield",                               // Zodiac
    "Laray Mayfield",                               // The Curious Case of Benjamin Button
    "Laray Mayfield|Meagan Lewis",                  // The Social Network
    "Laray Mayfield",                               // The Girl with the Dragon Tattoo
    "Laray Mayfield",                               // Gone Girl
    "Laray Mayfield",                               // Mank
    "Laray Mayfield",                               // The Killer
    "Laray Mayfield",                               // The Further Mis-Adventures of Cliff Booth
  ],
  "Production Designer": [
    "Norman Reynolds",                              // Alien³
    "Arthur Max",                                   // Se7en
    "Jeffrey Beecroft",                             // The Game
    "Alex McDowell",                                // Fight Club
    "Arthur Max",                                   // Panic Room
    "Donald Graham Burt",                           // Zodiac
    "Donald Graham Burt",                           // The Curious Case of Benjamin Button
    "Donald Graham Burt",                           // The Social Network
    "Donald Graham Burt",                           // The Girl with the Dragon Tattoo
    "Donald Graham Burt",                           // Gone Girl
    "Donald Graham Burt",                           // Mank
    "Donald Graham Burt",                           // The Killer
    "Donald Graham Burt",                           // The Further Mis-Adventures of Cliff Booth
  ],
  "Costume Designer": [
    "David Perry|Bob Ringwood",                     // Alien³
    "Michael Kaplan",                               // Se7en
    "Michael Kaplan|Edgar Pomeroy",                 // The Game
    "Michael Kaplan",                               // Fight Club
    "Michael Kaplan",                               // Panic Room
    "Casey Storm",                                  // Zodiac
    "Jacqueline West",                              // The Curious Case of Benjamin Button
    "Jacqueline West",                              // The Social Network
    "Trish Summerville",                            // The Girl with the Dragon Tattoo
    "Trish Summerville",                            // Gone Girl
    "Trish Summerville",                            // Mank
    "Cate Adams",                                   // The Killer
    "Trish Summerville",                            // The Further Mis-Adventures of Cliff Booth
  ],
};

// Academy Awards for each film's pop-up; other = [wins, nominations] in every other category
const AWARDS = {
  "Alien³": { wins: [], nominated: [], other: [0, 1] },
  "Se7en": { wins: [], nominated: ["Editing: Richard Francis-Bruce"], other: [0, 0] },
  "The Game": { wins: [], nominated: [], other: [0, 0] },
  "Fight Club": { wins: [], nominated: [], other: [0, 1] },
  "Panic Room": { wins: [], nominated: [], other: [0, 0] },
  "Zodiac": { wins: [], nominated: [], other: [0, 0] },
  "The Curious Case of Benjamin Button": { wins: ["Production Design: Donald Graham Burt"], nominated: ["Picture", "Director: David Fincher", "Actor/Actress: Brad Pitt", "Screenplay: Eric Roth, Robin Swicord", "Score: Alexandre Desplat", "Cinematography: Claudio Miranda", "Editing: Angus Wall, Kirk Baxter", "Costume Design: Jacqueline West"], other: [2, 4] },
  "The Social Network": { wins: ["Screenplay: Aaron Sorkin", "Score: Trent Reznor, Atticus Ross", "Editing: Angus Wall, Kirk Baxter"], nominated: ["Picture", "Director: David Fincher", "Actor/Actress: Jesse Eisenberg", "Cinematography: Jeff Cronenweth"], other: [0, 1] },
  "The Girl with the Dragon Tattoo": { wins: ["Editing: Angus Wall, Kirk Baxter"], nominated: ["Actor/Actress: Rooney Mara", "Cinematography: Jeff Cronenweth"], other: [0, 2] },
  "Gone Girl": { wins: [], nominated: ["Actor/Actress: Rosamund Pike"], other: [0, 0] },
  "Mank": { wins: ["Cinematography: Erik Messerschmidt", "Production Design: Donald Graham Burt"], nominated: ["Picture", "Director: David Fincher", "Actor/Actress: Gary Oldman", "Score: Trent Reznor, Atticus Ross", "Costume Design: Trish Summerville"], other: [0, 3] },
  "The Killer": { wins: [], nominated: [], other: [0, 0] },
  "The Further Mis-Adventures of Cliff Booth": "TBA",
};
