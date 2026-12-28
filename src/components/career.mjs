import { list } from './text.mjs';

const FIRST = 2015, YEARS = 12; // the chart runs from January 2015 to December 2026

export const degrees = items => list(items.map(([when, name, where]) => `<li><p class="when">${when}</p><h2>${name}</h2><p>${where}</p></li>`), 'degrees');

/* `from` is "year-month". `months` is the length; leave it out for a role that is still going. */
const role = colour => r => {
  const [y, m] = r.from.split('-').map(Number), start = (y - FIRST) * 12 + m - 1, length = r.months ?? YEARS * 12 - start;
  const percent = n => +(n / YEARS / 12 * 100).toFixed(2);
  return `<div class="row"><p><strong>${r.title}</strong><small>${r.text}</small></p><div class="track"><i style="--a:${percent(start)}%;--b:${percent(length)}%;--k:${colour}"></i></div></div>`;
};
export const timeline = ({ university, industry, earlier }) => `<div class="chart">
<div class="axis" aria-hidden="true"><span></span><ol>${Array.from({ length: YEARS }, (_, i) => `<li>${FIRST + i}</li>`).join('')}</ol></div>
<h2 class="group">University</h2>
${university.map(role('var(--ink)')).join('\n')}
<h2 class="group">Industry</h2>
${industry.map(role('#d8602f')).join('\n')}
<details class="early"><summary>${earlier.title}</summary>
${earlier.roles.map(role('#d8602f')).join('\n')}
</details>
</div>`;
