import { columnList, months, article } from '../components/columns.mjs';
import { column } from '../content/site.mjs';
import { columns, retrospective } from '../content/columns.mjs';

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
    content: `${columnList(columns)}${retrospective.length ? `
<section class="retro"><h2>Retrospective columns</h2>
<p>Each one is set on a Monday in 2024 and argues only from what was known that day. They were prepared in ${retrospective[0].prepared}. Open a month to read them.</p>
${months(retrospective)}</section>` : ''}`
  },
  ...[columns, retrospective].flatMap(set => set.map(c => ({
    ...look,
    file: c.file,
    part: 'columns.html',
    title: c.title,
    long: true,
    description: c.summary,
    content: article(c, near(set, c))
  })))
] : [];
