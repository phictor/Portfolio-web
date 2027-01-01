/* Reads the columns in src/columns, newest first. How to write one: src/columns/README.md */
import { readFileSync, readdirSync } from 'node:fs';
import { escape, plain, markdown } from '../services/markdown.mjs';
import { column } from './site.mjs';

const folder = new URL('../columns/', import.meta.url);

/* Splits a file into its title, date and summary, and the column itself.
   Blank lines between them, and a series name above the title, are fine. */
function split(text) {
  const lines = text.replace(/^\uFEFF/, '').replace(/\r/g, '').split('\n'), about = {};
  let n = 0;
  for (; n < lines.length; n++) {
    const found = lines[n].match(/^\W*(title|date|summary|topic)\W*:\W*?\s*(.*)$/i);
    if (found) about[found[1].toLowerCase()] = found[2].trim();
    else if (about.title && lines[n].trim() && !/^write here\.?$/i.test(lines[n].trim())) break;
  }
  return [about, lines.slice(n).join('\n').trim()];
}

function read(name) {
  const stop = problem => { throw new Error(`src/columns/${name}: ${problem}`); };
  const [about, body] = split(readFileSync(new URL(encodeURIComponent(name), folder), 'utf8'));
  if (!about.title) stop('add a line at the top that starts with "title:"');
  const dmy = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(about.date); // 15/1/2027: the day comes first
  const date = new Date(dmy ? Date.UTC(dmy[3], dmy[2] - 1, dmy[1]) : /^\d{4}-\d\d-\d\d$/.test(about.date) ? about.date : `${(about.date || '').replace(/(\d)(st|nd|rd|th)\b/, '$1')} UTC`);
  if (!about.date || isNaN(date)) stop('add a date at the top, such as "date: 15 January 2027"');
  if (!body) stop('write the column below the title, date and summary');
  const topic = column.topics.find(t => t.toLowerCase() === (about.topic || '').toLowerCase());
  if (about.topic && !topic) stop(`the topic must be one of: ${column.topics.join(', ')}`);
  const slug = (/^my-column/i.test(name) ? about.title : name.slice(0, -3)).replace(/['’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) stop('use letters or numbers in the file name');
  const [text, notes] = body.split(/^## Sources\s*$/m); // the sources fold away under the column
  const words = plain(text), first = plain(text.split(/\n\s*\n/).find(p => !p.startsWith('#')) || '');
  return {
    file: `column-${slug}.html`,
    title: escape(about.title),
    summary: escape(about.summary || (first.length > 160 ? first.slice(0, 160).replace(/\s+\S*$/, '') + '…' : first)),
    topic,
    time: +date,
    iso: date.toISOString().slice(0, 10),
    date: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
    minutes: Math.max(1, Math.round(words.split(/\s+/).length / 220)),
    body: markdown(text.trim()),
    sources: notes ? markdown(notes.trim()) : ''
  };
}

const all = readdirSync(folder).filter(f => /\.md$/i.test(f) && f !== 'README.md').map(read).sort((a, b) => b.time - a.time || a.file.localeCompare(b.file));

const twice = all.find((c, i) => all.findIndex(d => d.file === c.file) !== i);
if (twice) throw new Error(`Two files in src/columns make the same address, ${twice.file}. Rename one.`);

// This month's columns are listed in full; the rest fold away by year and month. Ibadan is an hour ahead of UTC.
const thisMonth = new Date(Date.now() + 36e5).toISOString().slice(0, 7);
const month = c => c.iso.slice(0, 7);
export const columns = all;
export const recent = all.filter(c => month(c) >= thisMonth);
export const earlier = all.filter(c => month(c) < thisMonth);

// The "Start here" columns, named in site.mjs.
export const start = column.start.map(name => {
  const found = all.find(c => c.file === `column-${name}.html`);
  if (!found) throw new Error(`src/content/site.mjs: "start" names ${name}, and there is no such column`);
  return found;
});
