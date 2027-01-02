# Portfolio

Personal website of Dr Emmanuel A. Adediran: plain HTML, CSS and JavaScript, with nothing to install except Node for the builder.

## How it is organised

| Folder | What it holds |
|---|---|
| `src/content/` | Facts used in more than one place: name, email, menu, profiles (`site.mjs`) every publication (`papers.mjs`) and every course (`courses.mjs`) |
| `src/pages/` | One file per page: its title, description, picture (`scene`) and content |
| `src/columns/` | One text file per column. How to write one is in its own README |
| `src/services/` | Helpers for the builder, such as the formatting used in columns |
| `src/components/` | Reusable parts: the page frame (`layout.mjs`), the one card and the layouts that hold it (`cards.mjs`: `cards`, `pair`, `block`, `stack`), lists of facts, research projects, publications, the timeline |
| `src/css/` | One style file per part. Colours are at the top of `base.css` |
| `js/hooks/` | What moves or responds: the scene and clock, figures, look (light or dark), glowing cards, career lines, web of work, cards arriving and numbers counting up, birds, palms and boat with their pause button, publication filter, column search, email address, menu, copy button |
| `js/services/` | What the hooks rely on: the drawing kit and pictures, the light for each hour, the time in Ibadan, page helpers |
| `js/vendor/` | Anime.js 5.1.0 (MIT), only its `animate` function. To update: `npm i animejs esbuild`, then bundle `export { animate } from 'animejs/animation'` with esbuild (`--bundle --minify --format=esm`) |
| `js/site.js` | Starts the hooks |
| `downloads/` | Files visitors can download. The lab sheet is printed to PDF from `src/downloads/labs.html` |
| `images/` | The sharing pictures and the phone icon |
| `tests/` | Checks that GitHub runs after every push: links, security settings, accessibility and the two searches |
| `fonts/` | Rethink Sans, served from this site, with its licence |

The `.html` files, `style.css`, `sitemap.xml`, `robots.txt` and `feed.xml` in the main folder are built from `src/`. Don't edit them by hand.

## To change something

1. Edit the file in `src/` (or `js/`).
2. Run `node build.mjs` to see the result on your computer.
3. Commit everything and push. Vercel builds the pages again and updates the site.

`node build.mjs --check` tells you if a page is out of date.

- **Write a column:** follow `src/columns/README.md`. Nothing to run: Vercel makes the page.
- **Add a paper:** add an entry to `src/content/papers.mjs`. The list, the filter counts and the number on the home page follow. Give it `selected: 5` to put it under "Selected".
- **Add a course:** add its code and title to a group in `src/content/courses.mjs`. The counts follow.
- **Change the "Start here" columns or the topics:** edit `column` in `src/content/site.mjs`.
- **Search engines and sharing:** `sitemap.xml`, `robots.txt` and `feed.xml` are built by `src/services/discovery.mjs`. The picture shown when a page is shared is `images/share.png`.
- **Change the web of work on the home page:** edit `src/content/web.mjs`.
- **Lines, corners and text sizes:** set once at the top of `src/css/base.css` (`--hair`, `--r`, `--big`, `--h2`, `--h3`, `--small`, `--fine`, `--item`, `--text`). `wide.css` makes them larger on very big screens. Use these names in new styles so that every page matches.
- **Colours:** each one in `base.css` is `light-dark(by day, by night)`. The hours are in `js/services/theme.js`, and again in the short script in `layout.mjs`.
- **Change the menu, email or profiles:** edit `src/content/site.mjs`. Every page follows.
- **Add a page:** copy a file in `src/pages/`, choose a `scene` from `js/services/scenes.js`, and add it to the menu.
- **Privacy page:** update `src/pages/privacy.mjs` before adding analytics, a form or embedded content.

On Vercel, `vercel.json` sets the build: `node build.mjs`, with nothing to install. Its security settings allow only this site's own scripts, and one short script in `layout.mjs` by its fingerprint: if you change that script, `node tests/files.mjs` prints the new one. If a file has a mistake, the build stops with a message and the live site stays as it was.
