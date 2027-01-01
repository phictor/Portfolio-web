import { columnList, archive, article, finder } from '../components/columns.mjs';
import { block, stack } from '../components/cards.mjs';
import { link } from '../components/text.mjs';
import { column } from '../content/site.mjs';
import { columns, recent, earlier, start } from '../content/columns.mjs';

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
    content: stack(
      block('Start here', columnList(start, '')),
      block('All columns', `<p class="soft">Columns dated before December 2026 began as my reflections at the time. I edited them and first published them here in December 2026.</p>
${finder(columns)}
<div id="browse">
${recent.length ? columnList(recent) : ''}
${earlier.length ? `${recent.length ? '<h3>Earlier columns</h3>\n' : ''}<p>Open a year, then a month.</p>
${archive(earlier)}` : ''}
</div>
<p>New columns also arrive by ${link('RSS feed', 'feed.xml')}, if you use a feed reader.</p>`)
    )
  },
  ...columns.map(c => ({
    ...look,
    file: c.file,
    part: 'columns.html',
    title: c.title,
    long: true,
    published: c.iso,
    beforePhD: c.iso < '2025-09-01', // the PhD dates from September 2025
    description: c.summary,
    content: article(c, near(columns, c))
  }))
] : [];
