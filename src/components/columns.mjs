import { site, column } from '../content/site.mjs';
import { link } from './text.mjs';

const when = c => `<time datetime="${c.iso}">${c.date}</time> · <span>${c.minutes} min read</span>`;

export const columnList = columns => `<ol class="columns">
${columns.map(c => `<li><h2>${link(c.title, c.file)}</h2><p>${c.summary}</p><p class="soft">${when(c)}</p></li>`).join('\n')}
</ol>`;

/* Earlier columns, folded by year, then by month. */
const fold = (columns, name, inside) => {
  const by = new Map();
  for (const c of columns) by.set(name(c), [...(by.get(name(c)) || []), c]);
  return `<div class="groups">${[...by].map(([title, list]) => `<details><summary><span><strong>${title}</strong> <small>${list.length} column${list.length > 1 ? 's' : ''}</small></span></summary>\n${inside(list)}</details>`).join('\n')}</div>`;
};
export const archive = columns => fold(columns, c => c.date.slice(-4), year => fold(year, c => c.date.split(' ')[1], columnList));

/* One column, with a way to reply and the next few to read. */
export const article = (c, others) => `<article class="article">
<p class="soft">${column.name} · ${when(c)}</p>
${c.body}${c.sources ? `\n<details class="sources"><summary>Sources and limits</summary><div>${c.sources}</div></details>` : ''}
</article>
<div class="after"><p>${link('Reply by email', `mailto:${site.email}?subject=${encodeURIComponent(`Re: ${c.title.replace(/&(amp|lt|gt|quot);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"' })[n])}`)}`, 'go')}</p>
${others.length ? `<h2>More columns</h2>\n${columnList(others)}\n` : ''}<p>${link('All columns', 'columns.html', 'go')}</p></div>`;
