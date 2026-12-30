import { list } from './text.mjs';

/* The degrees, side by side in large type: [when, degree, where]. */
export const degrees = items => list(items.map(([when, name, where]) => `<li><p class="when">${when}</p><h2>${name}</h2><p>${where}</p></li>`), 'degrees', 'Education');

/* A vertical timeline: [when, title, text, still going]. A filled marker means it continues today. */
export const spine = items => `<ol class="spine">${items.map(([when, title, text, now]) => `<li${now ? ' class="now"' : ''}><p class="when">${when}</p><h3>${title}</h3>${text ? `<p>${text}</p>` : ''}</li>`).join('\n')}</ol>`;
