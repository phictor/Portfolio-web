# Portfolio

Personal website of Dr Emmanuel A. Adediran. Plain HTML, CSS and JavaScript, with no build step.

- `index.html`: all the text and links
- `style.css`: colours, type and layout (colours are at the top)
- `cinema.css`: the scroll film on the opening screen and research figures (off for visitors who reduce motion)
- `site.js`: the Ibadan skyline, its time-of-day light, the scroll film, and the publications filter
- `privacy.html`: privacy, cookies, terms, copyright and accessibility. Update it before adding analytics, a form, or embedded content
- `fonts/`: Rethink Sans, served from this site, with its licence

To add a paper, copy an `<li data-t="...">` in the Publications section and edit it. `data-t` is `j` (journal), `c` (conference), `p` (preprint) or `o` (other). Update the counts on the filter buttons too.

To put it online, import this repository at vercel.com/new and choose the framework preset "Other". Every push then updates the site.
