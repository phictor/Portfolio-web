/* Reads the columns in src/columns, newest first. How to write one: src/columns/README.md */
import { readFileSync, readdirSync } from 'node:fs';
import { escape, plain, markdown } from '../services/markdown.mjs';

const folder = new URL('../columns/', import.meta.url);

function read(name) {
  const stop = problem => { throw new Error(`src/columns/${name}: ${problem}`); };
  const [top, ...rest] = readFileSync(new URL(encodeURIComponent(name), folder), 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '').trim().split(/\n[ \t]*\n/);
  const about = Object.fromEntries(top.split('\n').map(l => l.match(/^\s*(\w+)\s*:\s*(.*)$/)).filter(Boolean).map(m => [m[1].toLowerCase(), m[2].trim()]));
  const body = rest.join('\n\n').trim();
  if (!about.title) stop('add a line at the top that starts with "title:"');
  const dmy = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(about.date); // 15/1/2027: the day comes first
  const date = new Date(dmy ? Date.UTC(dmy[3], dmy[2] - 1, dmy[1]) : /^\d{4}-\d\d-\d\d$/.test(about.date) ? about.date : `${(about.date || '').replace(/(\d)(st|nd|rd|th)\b/, '$1')} UTC`);
  if (!about.date || isNaN(date)) stop('add a date at the top, such as "date: 15 January 2027"');
  if (!body) stop('leave a blank line after the top lines, then write the column');
  const slug = name.slice(0, -3).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) stop('use letters or numbers in the file name');
  const words = plain(body), first = plain(body.split(/\n\s*\n/).find(p => !p.startsWith('#')) || '');
  return {
    file: `column-${slug}.html`,
    title: escape(about.title),
    summary: escape(about.summary || (first.length > 160 ? first.slice(0, 160).replace(/\s+\S*$/, '') + '…' : first)),
    time: +date,
    iso: date.toISOString().slice(0, 10),
    date: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
    minutes: Math.max(1, Math.round(words.split(/\s+/).length / 220)),
    body: markdown(body)
  };
}

export const columns = readdirSync(folder).filter(f => /\.md$/i.test(f) && f !== 'README.md').map(read).sort((a, b) => b.time - a.time || a.file.localeCompare(b.file));

const twice = columns.find((c, i) => columns.findIndex(d => d.file === c.file) !== i);
if (twice) throw new Error(`Two files in src/columns make the same address, ${twice.file}. Rename one.`);
