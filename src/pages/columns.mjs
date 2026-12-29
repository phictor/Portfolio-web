import { columnList, months, article } from '../components/columns.mjs';
import { column } from '../content/site.mjs';
import { columns, earlier } from '../content/columns.mjs';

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
    content: `${columnList(columns)}${earlier.length ? `
<section class="earlier"><h2>Earlier columns</h2>
<p>Open a month to read them.</p>
${months(earlier)}</section>` : ''}`
  },
  ...[columns, earlier].flatMap(set => set.map(c => ({
    ...look,
    file: c.file,
    part: 'columns.html',
    title: c.title,
    long: true,
    description: c.summary,
    content: article(c, near(set, c))
  })))
] : [];
