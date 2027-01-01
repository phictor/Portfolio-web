import { column } from '../content/site.mjs';
import { link } from './text.mjs';
import { mail } from './mail.mjs';
import { cards, block, stack } from './cards.mjs';

export const topicId = t => t.toLowerCase().replace(/ /g, '-');

const when = c => `<time datetime="${c.iso}">${c.date}</time> · <span>${c.minutes} min read</span>${c.topic ? ` · ${link(c.topic, `columns.html#${topicId(c.topic)}`)}` : ''}`;

const asCard = c => ({ kind: c.topic, title: link(c.title, c.file), text: c.summary, foot: `<time datetime="${c.iso}">${c.date}</time> · <span>${c.minutes} min read</span>`, data: c.topic ? ` data-topic="${topicId(c.topic)}"` : '' });

export const columnList = (columns, cls = 'two') => cards(columns.map(asCard), cls);

/* Search and topics. js/hooks/use-finder.js shows it, and fills in the results. */
export const finder = columns => `<div class="finder" id="finder" hidden>
<label for="find">Search titles and summaries</label>
<input type="search" id="find" autocomplete="off">
<div class="tabs" role="group" aria-label="Topics"><button type="button" value="" aria-pressed="true">All ${columns.length}</button>${column.topics.map(t => [t, columns.filter(c => c.topic === t).length]).filter(([, n]) => n).map(([t, n]) => `<button type="button" id="${topicId(t)}" value="${topicId(t)}" aria-pressed="false">${t} ${n}</button>`).join('')}</div>
<p class="soft" id="count" role="status"></p>
<ul class="cards two" id="found" hidden></ul>
<button type="button" class="btn alt" id="more" hidden>Show more</button>
</div>`;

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
<p class="reply">${mail({ text: 'Reply by email', subject: `Re: ${c.title}`, cls: 'go' })}</p>
</article>
${stack(...(others.length ? [block('More columns', columnList(others, ''), `<p>${link('All columns', 'columns.html', 'go')}</p>`)] : []))}`;
