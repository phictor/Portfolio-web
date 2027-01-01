/* The one card used on every page, and the layouts that hold it.
   A card: { id, kind, title, text, html, foot, links, art, data }. `text` is one paragraph or a list of them,
   `html` is anything richer (a list, a timeline, bars), and `links` are finished links. Only `title` is required. */
import { list } from './text.mjs';

const card = (c, level) => `<li${c.id ? ` id="${c.id}"` : ''}${c.data || ''}>${c.art || ''}${c.kind ? `<p class="kind">${c.kind}</p>` : ''}<h${level}>${c.title}</h${level}>${[c.text || []].flat().map(t => `<p class="text">${t}</p>`).join('')}${c.html || ''}${c.foot ? `<p class="soft">${c.foot}</p>` : ''}${c.links?.length ? `<p class="ways">${c.links.join(' ')}</p>` : ''}</li>`;

/* A row of three. `cls` changes that: 'two', 'four' for short facts in large type, or 'main' for the one that matters most. */
export const cards = (items, cls = '', level = 3, label) => list(items.map(c => card(c, level)), `cards${cls ? ' ' + cls : ''}`, label);

/* Two stacks side by side, for cards of very different heights. */
export const pair = (left, right, level = 2) => `<div class="pair">${cards(left, 'one', level)}\n${cards(right, 'one', level)}</div>`;

/* A heading with what belongs under it, and a page made of them. */
export const block = (title, ...content) => `<section class="block"${title ? ` id="${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}"><h2>${title}</h2>` : '>'}\n${content.join('\n')}</section>`;
export const stack = (...blocks) => `<div class="stack">${blocks.join('\n')}</div>`;
