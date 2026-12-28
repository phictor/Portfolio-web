import { columnList, article } from '../components/columns.mjs';
import { columns } from '../content/columns.mjs';

const look = { scene: 'press' };

/* The list, then one page for each column. Nothing is made until there is a column. */
export default columns.length ? [
  {
    ...look,
    title: 'Columns',
    description: 'Columns by Emmanuel Adediran.',
    lead: 'Shorter pieces, written for any reader.',
    content: columnList(columns)
  },
  ...columns.map(c => ({
    ...look,
    file: c.file,
    part: 'columns.html',
    title: c.title,
    long: true,
    description: c.summary,
    content: article(c, columns.filter(o => o !== c).slice(0, 3))
  }))
] : [];
