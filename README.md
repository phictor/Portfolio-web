# Portfolio

Personal website of Dr Emmanuel A. Adediran: plain HTML, CSS and JavaScript, with nothing to install except Node for the builder.

## How it is organised

| Folder | What it holds |
|---|---|
| `src/content/` | Facts used in more than one place: name, email, menu, profiles (`site.mjs`) and every publication (`papers.mjs`) |
| `src/pages/` | One file per page: its title, description, picture (`scene`) and content |
| `src/components/` | Reusable parts: the page frame (`layout.mjs`), lists of facts, research projects, publications, product cards, the timeline |
| `src/css/` | One style file per part. Colours are at the top of `base.css` |
| `js/hooks/` | What moves or responds: the scene and clock, figures, filter, menu, copy button, swipe rows |
| `js/services/` | What the hooks rely on: the drawing kit and pictures, the light for each hour, the time in Ibadan, page helpers |
| `js/site.js` | Starts the hooks |
| `downloads/` | Files visitors can download. The lab sheet is printed to PDF from `src/downloads/labs.html` |
| `fonts/` | Rethink Sans, served from this site, with its licence |

The `.html` files and `style.css` in the main folder are built from `src/`. Don't edit them by hand.

## To change something

1. Edit the file in `src/` (or `js/`).
2. Run `node build.mjs`.
3. Commit everything and push. Vercel updates the site.

`node build.mjs --check` tells you if a page is out of date.

- **Add a paper:** add an entry to `src/content/papers.mjs`. The list, the filter counts and the number on the home page follow. Give it `selected: 5` to put it under "Selected".
- **Change the menu, email or profiles:** edit `src/content/site.mjs`. Every page follows.
- **Add a page:** copy a file in `src/pages/`, choose a `scene` from `js/services/scenes.js`, and add it to the menu.
- **Privacy page:** update `src/pages/privacy.mjs` before adding analytics, a form or embedded content.

On Vercel, the framework preset is "Other", with no build command.
