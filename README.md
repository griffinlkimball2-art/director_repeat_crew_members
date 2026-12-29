# Directors by Major Crew Members

Who directors work with again and again, film by film.

- `index.html`: the home page, with a card for each director
- `directors.js`: the list of directors on the home page
- `style.css` and `page.js`: the design and code every director's page shares
- One folder per director, with their `crew.js` (films, ratings, names, colors) and `pictures/`

## Repeat Collaborator Score

For each released film, count the roles with an underlined name (someone with two or more films in that role), then average across the director's films. The most possible is 8. The director's own credits don't count. The home page works it out from each `crew.js`.

## Updating a director

**Crew news:** open that director's `crew.js` and change the name on the right film's line. Counts, averages, underlines, the dropdown and the home page update themselves.

**Rumors:** put `*` right after the name, like `'Greig Fraser*'`. Remove it once it's confirmed.

**Credited work only:** leave out uncredited work, even the director's own, and smaller credits like additional editor. If it's worth knowing, mention it in `NOTES`.

**No credit:** use `'NA'` when nobody is credited for a role on a film. It's never underlined, ranked or counted.

**Awards:** each film's Academy Awards are at the bottom of `crew.js`, under `AWARDS`. The notes there explain the format.

**Upcoming films:** use `'TBA'` for the year and `null` for the rating until the film is out.

**Pictures:** add a JPG to that director's `pictures/`, named after the person or film in lowercase with dashes and no accents, like `renee-april.jpg` or `dune-part-two.jpg`.

## Adding a director

1. Copy an existing director's folder and rename it, like `robert-eggers`.
2. Change the title in its `index.html`, and everything in its `crew.js`.
3. Replace the files in `pictures/`.
4. Add the folder name to `directors.js`.
