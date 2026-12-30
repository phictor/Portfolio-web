/* Plain sections, title on one side and content on the other: [title, ...content].
   A plain string becomes a paragraph; use { html } for a list, link row or figure. */
export const sections = list => list.map(([title, ...content]) => `<section id="${title.toLowerCase().replace(/[^a-z]+/g, '-')}"><h2>${title}</h2><div>${content.map(c => c.html || `<p>${c}</p>`).join('')}</div></section>`).join('\n');

/* A page made only of sections. */
export const doc = (list, top = '') => `<div class="doc">
${top}${sections(list)}
</div>`;

export const updatedOn = date => `<p class="soft">Last updated ${date}</p>\n`;
