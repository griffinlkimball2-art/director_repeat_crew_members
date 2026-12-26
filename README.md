# Denis Villeneuve's English-Language Films by Major Crew Members

A page showing who Denis Villeneuve works with again and again.

- `index.html`: the layout and the code that draws the page
- `crew.js`: the films, ratings and crew names
- `pictures/`: posters and portraits

## Updating it

**Crew news:** open `crew.js`, find the role, and replace `'TBA'` on the Bond 26 line. Film counts, averages, underlines and the dropdown update themselves.

**Rumors:** put `*` right after the name, like `'Greig Fraser*'`. A "Rumored" note appears under the table while any name has one. Remove the `*` once it's confirmed.

**A film comes out:** in the film list at the top of `crew.js`, fill in its year and replace `null` with its rating.

**Pictures:** add a JPG to `pictures/` named after the person or film, in lowercase with dashes and no accents:
`joe-walker.jpg`, `renee-april.jpg`, `dune-part-two.jpg`. If a film's title changes, rename its picture to match.
