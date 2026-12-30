/* A row of cards: ways in on the home page, laboratory exercises, columns to start with, reasons to write.
   Each card: { kind, title, text, links }. `links` is a list of finished links; the first is the main one. */
import { list } from './text.mjs';

export const cards = (items, cls = '', level = 2) => list(items.map(c => `<li>${c.kind ? `<p class="kind">${c.kind}</p>` : ''}<h${level}>${c.title}</h${level}><p>${c.text}</p>${c.links?.length ? `<p class="ways">${c.links.join(' ')}</p>` : ''}</li>`), `cards${cls ? ' ' + cls : ''}`);
