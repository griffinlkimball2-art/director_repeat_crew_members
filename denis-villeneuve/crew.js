// All the information on this director's page. Edit this file to update it.

const DV = 'Denis Villeneuve';
const TITLE = "Denis Villeneuve's English-Language Films by Major Crew Members";

// Page colors, each as [light mode, dark mode].
const COLORS = {
  bg: ['#eb9c42', '#1c110a'],
  bg2: ['#f8dcb4', '#2a1a10'],
  ink: ['#1f1209', '#f7e2c8'],
  soft: ['#4a2c10', '#d3b08a'],
  dot: ['#1f1209', '#f0922b'],
  on: ['#f8dcb4', '#1c110a'],
  line: ['#1f120940', '#f7e2c833'],
};

// Sentences shown in the dropdown panel for a role. Use these for the director's own credits, which aren't ranked.
const NOTES = {
  'Writer': 'Villeneuve himself has 3 writing credits, on the Dune films.',
};

// One line per film: [title, US release year, Letterboxd rating].
// Use null for the rating until a film is out. That marks it as upcoming and keeps it out of the averages.
const F = [
  ['Prisoners', 2013, 4.3],
  ['Enemy', 2014, 3.5],
  ['Sicario', 2015, 4.0],
  ['Arrival', 2016, 4.1],
  ['Blade Runner 2049', 2017, 4.1],
  ['Dune', 2021, 3.9],
  ['Dune: Part Two', 2024, 4.4],
  ['Dune: Part Three', 2026, 4.1],
  ['Bond 26', 'TBA', null],
];

// One list per role, with one entry per film in the same order as above.
// If two people share a role, separate them with | inside the quotes. Use 'TBA' for a job that isn't filled yet.
// Put * right after a name that is only rumored, like 'Greig Fraser*'. Remove the * once it's confirmed.
const C = {
  'Top-Billed Actor': [
    'Hugh Jackman',                           // Prisoners
    'Jake Gyllenhaal',                        // Enemy
    'Emily Blunt',                            // Sicario
    'Amy Adams',                              // Arrival
    'Ryan Gosling',                           // Blade Runner 2049
    'Timothée Chalamet',                      // Dune
    'Timothée Chalamet',                      // Dune: Part Two
    'Timothée Chalamet',                      // Dune: Part Three
    'Robert Pattinson',                       // Bond 26
  ],
  'Writer': [
    'Aaron Guzikowski',                       // Prisoners
    'Javier Gullón',                          // Enemy
    'Taylor Sheridan',                        // Sicario
    'Eric Heisserer',                         // Arrival
    'Hampton Fancher|Michael Green',          // Blade Runner 2049
    'Jon Spaihts|Eric Roth|' + DV,            // Dune
    'Jon Spaihts|' + DV,                      // Dune: Part Two
    'Brian K. Vaughan|' + DV,                 // Dune: Part Three
    'Steven Knight',                          // Bond 26
  ],
  'Composer': [
    'Jóhann Jóhannsson',                      // Prisoners
    'Danny Bensi|Saunder Jurriaans',          // Enemy
    'Jóhann Jóhannsson',                      // Sicario
    'Jóhann Jóhannsson',                      // Arrival
    'Hans Zimmer|Benjamin Wallfisch',         // Blade Runner 2049
    'Hans Zimmer',                            // Dune
    'Hans Zimmer',                            // Dune: Part Two
    'Hans Zimmer',                            // Dune: Part Three
    'TBA',                                    // Bond 26
  ],
  'Cinematographer': [
    'Roger Deakins',                          // Prisoners
    'Nicolas Bolduc',                         // Enemy
    'Roger Deakins',                          // Sicario
    'Bradford Young',                         // Arrival
    'Roger Deakins',                          // Blade Runner 2049
    'Greig Fraser',                           // Dune
    'Greig Fraser',                           // Dune: Part Two
    'Linus Sandgren',                         // Dune: Part Three
    'Greig Fraser*',                          // Bond 26
  ],
  'Editor': [
    'Joel Cox|Gary Roach',                    // Prisoners
    'Matthew Hannam',                         // Enemy
    'Joe Walker',                             // Sicario
    'Joe Walker',                             // Arrival
    'Joe Walker',                             // Blade Runner 2049
    'Joe Walker',                             // Dune
    'Joe Walker',                             // Dune: Part Two
    'Joe Walker',                             // Dune: Part Three
    'Joe Walker',                             // Bond 26
  ],
  'Casting Director': [
    'Kerry Barden|Paul Schnee',               // Prisoners
    'Deirdre Bowen',                          // Enemy
    'Francine Maisler',                       // Sicario
    'Francine Maisler',                       // Arrival
    'Francine Maisler',                       // Blade Runner 2049
    'Francine Maisler|Jina Jay',              // Dune
    'Francine Maisler',                       // Dune: Part Two
    'Francine Maisler',                       // Dune: Part Three
    'Nina Gold',                              // Bond 26
  ],
  'Production Designer': [
    'Patrice Vermette',                       // Prisoners
    'Patrice Vermette',                       // Enemy
    'Patrice Vermette',                       // Sicario
    'Patrice Vermette',                       // Arrival
    'Dennis Gassner',                         // Blade Runner 2049
    'Patrice Vermette',                       // Dune
    'Patrice Vermette',                       // Dune: Part Two
    'Patrice Vermette',                       // Dune: Part Three
    'TBA',                                    // Bond 26
  ],
  'Costume Designer': [
    'Renée April',                            // Prisoners
    'Renée April',                            // Enemy
    'Renée April',                            // Sicario
    'Renée April',                            // Arrival
    'Renée April',                            // Blade Runner 2049
    'Jacqueline West|Bob Morgan',             // Dune
    'Jacqueline West',                        // Dune: Part Two
    'Jacqueline West',                        // Dune: Part Three
    'TBA',                                    // Bond 26
  ],
};
