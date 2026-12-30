/* A vertical timeline: [when, title, text, still going]. A filled marker means it continues today. */
export const spine = items => `<ol class="spine">${items.map(([when, title, text, now]) => `<li${now ? ' class="now"' : ''}><p class="when">${when}</p><h3>${title}</h3>${text ? `<p>${text}</p>` : ''}</li>`).join('\n')}</ol>`;
