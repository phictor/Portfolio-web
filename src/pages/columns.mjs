import { columnList, article } from '../components/columns.mjs';
import { column } from '../content/site.mjs';
import { columns } from '../content/columns.mjs';

const look = { scene: 'press' };

/* The list, then one page for each column. Nothing is made until there is a column. */
export default columns.length ? [
  {
    ...look,
    title: column.name,
    description: `${column.about} By Emmanuel Adediran.`,
    lead: column.about,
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
