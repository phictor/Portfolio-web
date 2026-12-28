# Portfolio

Personal website of Dr Emmanuel A. Adediran. Plain HTML, CSS and JavaScript, with no build step.

- `index.html`: the home page, with a link to each section
- `research.html`, `teaching.html`, `publications.html`, `products.html`, `service.html`, `career.html`: one page per section
- `style.css`: colours, type and layout (colours are at the top)
- `cinema.css`: motion for the research figures (off for visitors who reduce motion)
- `site.js`: the picture on each page (`scenes`, chosen by `data-scene` in the page), its time-of-day light (scrolling plays one whole day), the menu, and the publications filter
- `privacy.html`: privacy, cookies, terms, copyright and accessibility. Update it before adding analytics, a form, or embedded content
- `fonts/`: Rethink Sans, served from this site, with its licence

To add a paper, copy an `<li data-t="...">` in `publications.html` and edit it. `data-t` is `j` (journal), `c` (conference), `p` (preprint) or `o` (other). Update the counts on the filter buttons and on the home page too.

The menu and footer are repeated in every page, so a change to either must be made in all eight.

To put it online, import this repository at vercel.com/new and choose the framework preset "Other". Every push then updates the site.

The four papers under "Selected" are copies at the top of `publications.html`, in the order they should appear.
