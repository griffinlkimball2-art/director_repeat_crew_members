const DV = 'David Lynch';
const TITLE = "David Lynch's Films by Major Crew Members";

// each color is [light mode, dark mode]
const COLORS = {
  bg: ["#981b1f", "#1a0708"],
  bg2: ["#74101a", "#2e0d10"],
  ink: ["#fff0ea", "#fbe0d8"],
  soft: ["#f6c9bf", "#dba79c"],
  dot: ["#2a0608", "#e2544a"],
  on: ["#fbe0d8", "#1a0708"],
  line: ["#fff0ea45", "#fbe0d833"]
};

// sentences shown under a role in the dropdown
const NOTES = {
  "Top-Billed Actor": "Lynch never had the same top-billed actor twice.",
  "Writer": "Lynch has a writing credit on every film except The Straight Story, and no co-writer worked with him twice.",
  "Composer": "Nobody is officially credited as composer on Eraserhead or Inland Empire.",
  "Editor": "Lynch edited Eraserhead and Inland Empire himself.",
  "Production Designer": "Lynch designed Eraserhead himself."
};

// films, oldest first: title, release year (USA), Letterboxd rating
const F = [
  ["Eraserhead", 1977, 3.8],
  ["The Elephant Man", 1980, 4.3],
  ["Dune", 1984, 2.9],
  ["Blue Velvet", 1986, 4.1],
  ["Wild at Heart", 1990, 3.9],
  ["Twin Peaks: Fire Walk With Me", 1992, 4.4],
  ["Lost Highway", 1997, 4.1],
  ["The Straight Story", 1999, 4.2],
  ["Mulholland Drive", 2001, 4.3],
  ["Inland Empire", 2006, 3.9]
];

// one line per film, same order as above; co-credits separated by |; DV is the director; 'NA' = nobody credited
const C = {
  "Top-Billed Actor": [
    "Jack Nance",                                   // Eraserhead
    "Anthony Hopkins",                              // The Elephant Man
    "Kyle MacLachlan",                              // Dune
    "Isabella Rossellini",                          // Blue Velvet
    "Nicolas Cage",                                 // Wild at Heart
    "Sheryl Lee",                                   // Twin Peaks: Fire Walk With Me
    "Patricia Arquette",                            // Lost Highway
    "Richard Farnsworth",                           // The Straight Story
    "Naomi Watts",                                  // Mulholland Drive
    "Laura Dern",                                   // Inland Empire
  ],
  "Writer": [
    DV,                                             // Eraserhead
    "Christopher De Vore|Eric Bergren|" + DV,       // The Elephant Man
    DV,                                             // Dune
    DV,                                             // Blue Velvet
    DV,                                             // Wild at Heart
    DV + "|Robert Engels",                          // Twin Peaks: Fire Walk With Me
    DV + "|Barry Gifford",                          // Lost Highway
    "John Roach|Mary Sweeney",                      // The Straight Story
    DV,                                             // Mulholland Drive
    DV,                                             // Inland Empire
  ],
  "Composer": [
    "NA",                                           // Eraserhead
    "John Morris",                                  // The Elephant Man
    "Toto",                                         // Dune
    "Angelo Badalamenti",                           // Blue Velvet
    "Angelo Badalamenti",                           // Wild at Heart
    "Angelo Badalamenti",                           // Twin Peaks: Fire Walk With Me
    "Angelo Badalamenti",                           // Lost Highway
    "Angelo Badalamenti",                           // The Straight Story
    "Angelo Badalamenti",                           // Mulholland Drive
    "NA",                                           // Inland Empire
  ],
  "Cinematographer": [
    "Frederick Elmes|Herbert Cardwell",             // Eraserhead
    "Freddie Francis",                              // The Elephant Man
    "Freddie Francis",                              // Dune
    "Frederick Elmes",                              // Blue Velvet
    "Frederick Elmes",                              // Wild at Heart
    "Ronald Victor Garcia",                         // Twin Peaks: Fire Walk With Me
    "Peter Deming",                                 // Lost Highway
    "Freddie Francis",                              // The Straight Story
    "Peter Deming",                                 // Mulholland Drive
    "NA",                                           // Inland Empire
  ],
  "Editor": [
    DV,                                             // Eraserhead
    "Anne V. Coates",                                  // The Elephant Man
    "Antony Gibbs",                                 // Dune
    "Duwayne Dunham",                               // Blue Velvet
    "Duwayne Dunham",                               // Wild at Heart
    "Mary Sweeney",                                 // Twin Peaks: Fire Walk With Me
    "Mary Sweeney",                                 // Lost Highway
    "Mary Sweeney",                                 // The Straight Story
    "Mary Sweeney",                                 // Mulholland Drive
    DV,                                             // Inland Empire
  ],
  "Casting Director": [
    "NA",                                           // Eraserhead
    "Maggie Cartier",                               // The Elephant Man
    "Jane Jenkins",                                 // Dune
    "Johanna Ray|Pat Golden|Pamela Guest",          // Blue Velvet
    "Johanna Ray",                                  // Wild at Heart
    "Johanna Ray",                                  // Twin Peaks: Fire Walk With Me
    "Johanna Ray|Elaine J. Huzzar",                    // Lost Highway
    "Jane Alderman|Lynn Blumenthal",                // The Straight Story
    "Johanna Ray",                                  // Mulholland Drive
    "Johanna Ray",                                  // Inland Empire
  ],
  "Production Designer": [
    DV,                                             // Eraserhead
    "Stuart Craig",                                 // The Elephant Man
    "Anthony Masters",                              // Dune
    "Patricia Norris",                              // Blue Velvet
    "Patricia Norris",                              // Wild at Heart
    "Patricia Norris",                              // Twin Peaks: Fire Walk With Me
    "Patricia Norris",                              // Lost Highway
    "Jack Fisk",                                    // The Straight Story
    "Jack Fisk",                                    // Mulholland Drive
    "NA",                                           // Inland Empire
  ],
  "Costume Designer": [
    "NA",                                           // Eraserhead
    "Patricia Norris",                              // The Elephant Man
    "Bob Ringwood",                                 // Dune
    "NA",                                           // Blue Velvet
    "Amy Stofsky",                                  // Wild at Heart
    "Patricia Norris",                              // Twin Peaks: Fire Walk With Me
    "Patricia Norris",                              // Lost Highway
    "Patricia Norris",                              // The Straight Story
    "Amy Stofsky",                                  // Mulholland Drive
    "Karen Baird|Heidi Bivens",                     // Inland Empire
  ],
};

// Academy Awards for each film's pop-up; other = [wins, nominations] in every other category
const AWARDS = {
  "Eraserhead": { wins: [], nominated: [], other: [0, 0] },
  "The Elephant Man": { wins: [], nominated: ["Picture", "Director: David Lynch", "Actor/Actress: John Hurt", "Screenplay: Christopher De Vore, Eric Bergren, David Lynch", "Score: John Morris", "Editing: Anne V. Coates", "Production Design: Stuart Craig", "Costume Design: Patricia Norris"], other: [0, 0] },
  "Dune": { wins: [], nominated: [], other: [0, 1] },
  "Blue Velvet": { wins: [], nominated: ["Director: David Lynch"], other: [0, 0] },
  "Wild at Heart": { wins: [], nominated: [], other: [0, 1] },
  "Twin Peaks: Fire Walk With Me": { wins: [], nominated: [], other: [0, 0] },
  "Lost Highway": { wins: [], nominated: [], other: [0, 0] },
  "The Straight Story": { wins: [], nominated: ["Actor/Actress: Richard Farnsworth"], other: [0, 0] },
  "Mulholland Drive": { wins: [], nominated: ["Director: David Lynch"], other: [0, 0] },
  "Inland Empire": { wins: [], nominated: [], other: [0, 0] },
};
