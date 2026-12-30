import { columnList, archive, article } from '../components/columns.mjs';
import { column } from '../content/site.mjs';
import { columns, recent, earlier } from '../content/columns.mjs';

const look = { scene: 'press' };

/* The three columns nearest in date. */
const near = (set, c) => { const others = set.filter(o => o !== c), n = set.indexOf(c); return others.slice(Math.max(0, Math.min(n - 1, others.length - 3))).slice(0, 3); };

/* The list, then one page for each column. Nothing is made until there is a column. */
export default columns.length ? [
  {
    ...look,
    title: column.name,
    description: `${column.about} By Emmanuel Adediran.`,
    lead: column.about,
    content: `${columnList(recent)}${earlier.length ? `
<section class="earlier"><h2>Earlier columns</h2>
<p>Open a year, then a month.</p>
${archive(earlier)}</section>` : ''}`
  },
  ...columns.map(c => ({
    ...look,
    file: c.file,
    part: 'columns.html',
    title: c.title,
    long: true,
    beforePhD: c.iso < '2025-09-01', // the PhD dates from September 2025
    description: c.summary,
    content: article(c, near(columns, c))
  }))
] : [];
