import { link } from './text.mjs';

const filters = [['j', 'Journal articles'], ['c', 'Conference papers'], ['p', 'Preprints and reports'], ['o', 'Handbook and university serials']];

const paper = (p, withYear) => `<li data-t="${p.type}"><h3>${p.url ? link(p.title, p.url) : p.title}</h3><p class="type">${p.kind}${withYear ? `, ${p.year}` : ''}</p><p>${p.authors.replace('E. Adediran', '<b>E. Adediran</b>')}<br>${p.venue}</p></li>`;
const group = (title, items, id) => `<div class="year"${id ? ` id="${id}"` : ''}><h2>${title}</h2><ul>
${items.map(p => paper(p, id)).join('\n')}
</ul></div>`;

/* The filter counts, the selection and the years all come from the one list of papers. */
export function publicationList(papers) {
  const selected = papers.filter(p => p.selected).sort((a, b) => a.selected - b.selected);
  const years = [...new Set(papers.map(p => p.year))].sort((a, b) => b - a);
  const tabs = [['s', 'Selected', selected.length], ['all', 'All', papers.length], ...filters.map(([type, name]) => [type, name, papers.filter(p => p.type === type).length])];
  return `<div class="list">
<div class="tabs" role="group" aria-label="Filter publications">${tabs.map(([value, name, n]) => `<button type="button" value="${value}" aria-pressed="${value === 'all'}">${name} ${n}</button>`).join('')}</div>
${group('Selected', selected, 'selected')}
${years.map(y => group(y, papers.filter(p => p.year === y))).join('\n')}
</div>`;
}
