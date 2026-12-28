/* Small pieces of text used all over the site. */
export const link = (text, url, cls) => `<a${cls ? ` class="${cls}"` : ''} href="${url}"${url.startsWith('downloads/') ? ' download' : ''}>${text}</a>`;
export const links = (list, gap = ' ', cls) => list.map(([text, url]) => link(text, url, cls)).join(gap);

/* A list of names and what they mean: duties, honours, facts and figures. */
export const facts = (list, cls) => `<dl${cls ? ` class="${cls}"` : ''}>${list.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('\n')}</dl>`;

export const list = (items, cls, label) => `<ul class="${cls}"${label ? ` aria-label="${label}"` : ''}>\n${items.join('\n')}\n</ul>`;
