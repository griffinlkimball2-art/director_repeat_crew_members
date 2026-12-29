// All the information on this director's page. Edit this file to update it.

const DV = 'Paul Thomas Anderson';
const TITLE = "Paul Thomas Anderson's Films by Major Crew Members";

// Page colors, each as [light mode, dark mode].
const COLORS = {
  bg: ['#74a6ee', '#0b142b'],
  bg2: ['#d9e7fc', '#152243'],
  ink: ['#0b1736', '#dfe8fb'],
  soft: ['#1d3163', '#a9bde6'],
  dot: ['#0b1736', '#74a6ee'],
  on: ['#d9e7fc', '#0b142b'],
  line: ['#0b173645', '#dfe8fb33'],
};

// Sentences shown in the dropdown panel for a role. Use these for the director's own credits, which aren't ranked.
const NOTES = {
  'Writer': 'Paul Thomas Anderson wrote all of his movies by himself.',
  'Cinematographer': 'Anderson shot Phantom Thread himself, uncredited, and shares the credit on Licorice Pizza.',
};

// One line per film: [title, US release year, Letterboxd rating].
// Use null for the rating until a film is out. That marks it as upcoming and keeps it out of the averages.
const F = [
  ['Hard Eight', 1997, 3.6],
  ['Boogie Nights', 1997, 4.2],
  ['Magnolia', 1999, 4.2],
  ['Punch-Drunk Love', 2002, 4.0],
  ['There Will Be Blood', 2007, 4.5],
  ['The Master', 2012, 4.0],
  ['Inherent Vice', 2014, 3.6],
  ['Phantom Thread', 2017, 4.2],
  ['Licorice Pizza', 2021, 3.5],
  ['One Battle After Another', 2025, 4.1],
];

// One list per role, with one entry per film in the same order as above.
// If two people share a role, separate them with | inside the quotes. Use 'TBA' for a job that isn't filled yet.
// Use 'NA' if nobody is credited for a job.
// Put * right after a name that is only rumored, like 'Greig Fraser*'. Remove the * once it's confirmed.
const C = {
  'Top-Billed Actor': [
    'Philip Baker Hall',                      // Hard Eight
    'Mark Wahlberg',                          // Boogie Nights
    'Tom Cruise',                             // Magnolia
    'Adam Sandler',                           // Punch-Drunk Love
    'Daniel Day-Lewis',                       // There Will Be Blood
    'Joaquin Phoenix',                        // The Master
    'Joaquin Phoenix',                        // Inherent Vice
    'Daniel Day-Lewis',                       // Phantom Thread
    'Alana Haim',                             // Licorice Pizza
    'Leonardo DiCaprio',                      // One Battle After Another
  ],
  'Writer': [
    DV,                                       // Hard Eight
    DV,                                       // Boogie Nights
    DV,                                       // Magnolia
    DV,                                       // Punch-Drunk Love
    DV,                                       // There Will Be Blood
    DV,                                       // The Master
    DV,                                       // Inherent Vice
    DV,                                       // Phantom Thread
    DV,                                       // Licorice Pizza
    DV,                                       // One Battle After Another
  ],
  'Composer': [
    'Michael Penn|Jon Brion',                 // Hard Eight
    'Michael Penn',                           // Boogie Nights
    'Jon Brion',                              // Magnolia
    'Jon Brion',                              // Punch-Drunk Love
    'Jonny Greenwood',                        // There Will Be Blood
    'Jonny Greenwood',                        // The Master
    'Jonny Greenwood',                        // Inherent Vice
    'Jonny Greenwood',                        // Phantom Thread
    'Jonny Greenwood',                        // Licorice Pizza
    'Jonny Greenwood',                        // One Battle After Another
  ],
  'Cinematographer': [
    'Robert Elswit',                          // Hard Eight
    'Robert Elswit',                          // Boogie Nights
    'Robert Elswit',                          // Magnolia
    'Robert Elswit',                          // Punch-Drunk Love
    'Robert Elswit',                          // There Will Be Blood
    'Mihai Malaimare Jr.',                    // The Master
    'Robert Elswit',                          // Inherent Vice
    'NA',                                     // Phantom Thread
    'Michael Bauman|' + DV,                   // Licorice Pizza
    'Michael Bauman',                         // One Battle After Another
  ],
  'Editor': [
    'Barbara Tulliver',                       // Hard Eight
    'Dylan Tichenor',                         // Boogie Nights
    'Dylan Tichenor',                         // Magnolia
    'Leslie Jones',                           // Punch-Drunk Love
    'Dylan Tichenor|Tatiana Riegel',          // There Will Be Blood
    'Leslie Jones|Peter McNulty',             // The Master
    'Leslie Jones',                           // Inherent Vice
    'Dylan Tichenor',                         // Phantom Thread
    'Andy Jurgensen',                         // Licorice Pizza
    'Andy Jurgensen',                         // One Battle After Another
  ],
  'Casting Director': [
    'Christine Sheaks',                       // Hard Eight
    'Christine Sheaks',                       // Boogie Nights
    'Cassandra Kulukundis',                   // Magnolia
    'Cassandra Kulukundis',                   // Punch-Drunk Love
    'Cassandra Kulukundis',                   // There Will Be Blood
    'Cassandra Kulukundis',                   // The Master
    'Cassandra Kulukundis',                   // Inherent Vice
    'Cassandra Kulukundis',                   // Phantom Thread
    'Cassandra Kulukundis',                   // Licorice Pizza
    'Cassandra Kulukundis',                   // One Battle After Another
  ],
  'Production Designer': [
    'Nancy Deren',                            // Hard Eight
    'Bob Ziembicki',                          // Boogie Nights
    'William Arnold|Mark Bridges',            // Magnolia
    'William Arnold',                         // Punch-Drunk Love
    'Jack Fisk',                              // There Will Be Blood
    'Jack Fisk|David Crank',                  // The Master
    'David Crank',                            // Inherent Vice
    'Mark Tildesley',                         // Phantom Thread
    'Florencia Martin',                       // Licorice Pizza
    'Florencia Martin',                       // One Battle After Another
  ],
  'Costume Designer': [
    'Mark Bridges',                           // Hard Eight
    'Mark Bridges',                           // Boogie Nights
    'Mark Bridges',                           // Magnolia
    'Mark Bridges',                           // Punch-Drunk Love
    'Mark Bridges',                           // There Will Be Blood
    'Mark Bridges',                           // The Master
    'Mark Bridges',                           // Inherent Vice
    'Mark Bridges',                           // Phantom Thread
    'Mark Bridges',                           // Licorice Pizza
    'Colleen Atwood',                         // One Battle After Another
  ],
};

// Academy Awards for each film, shown when someone hovers over or taps its poster. Use 'TBA' until they're known.
// wins and nominated cover ten categories: Picture, Director, Actor/Actress (leads), Screenplay, Score, Cinematography,
// Editing, Casting, Production Design and Costume Design. List a category once, under wins if it won.
// other is every remaining category, as [wins, total nominations including those wins].
const AWARDS = {
  'Hard Eight': {
    wins: [],
    nominated: [],
    other: [0, 0],
  },
  'Boogie Nights': {
    wins: [],
    nominated: ['Screenplay: Paul Thomas Anderson'],
    other: [0, 2],
  },
  'Magnolia': {
    wins: [],
    nominated: ['Screenplay: Paul Thomas Anderson'],
    other: [0, 2],
  },
  'Punch-Drunk Love': {
    wins: [],
    nominated: [],
    other: [0, 0],
  },
  'There Will Be Blood': {
    wins: ['Actor/Actress: Daniel Day-Lewis', 'Cinematography: Robert Elswit'],
    nominated: ['Picture', 'Director: Paul Thomas Anderson', 'Screenplay: Paul Thomas Anderson', 'Editing: Dylan Tichenor', 'Production Design: Jack Fisk'],
    other: [0, 1],
  },
  'The Master': {
    wins: [],
    nominated: ['Actor/Actress: Joaquin Phoenix'],
    other: [0, 2],
  },
  'Inherent Vice': {
    wins: [],
    nominated: ['Screenplay: Paul Thomas Anderson', 'Costume Design: Mark Bridges'],
    other: [0, 0],
  },
  'Phantom Thread': {
    wins: ['Costume Design: Mark Bridges'],
    nominated: ['Picture', 'Director: Paul Thomas Anderson', 'Actor/Actress: Daniel Day-Lewis', 'Score: Jonny Greenwood'],
    other: [0, 1],
  },
  'Licorice Pizza': {
    wins: [],
    nominated: ['Picture', 'Director: Paul Thomas Anderson', 'Screenplay: Paul Thomas Anderson'],
    other: [0, 0],
  },
  'One Battle After Another': {
    wins: ['Picture', 'Director: Paul Thomas Anderson', 'Screenplay: Paul Thomas Anderson', 'Editing: Andy Jurgensen', 'Casting: Cassandra Kulukundis'],
    nominated: ['Actor/Actress: Leonardo DiCaprio', 'Score: Jonny Greenwood', 'Cinematography: Michael Bauman', 'Production Design: Florencia Martin'],
    other: [1, 4],
  },
};
