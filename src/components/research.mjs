import { link, links, facts, list } from './text.mjs';

export const themes = items => list(items.map(t => `<li><h2>${t.title}</h2><p>${t.text}</p><ul>${t.work.map(([name, url, note]) => `<li>${link(name, url)} <small>${note}</small></li>`).join('')}</ul></li>`), 'themes');

/* One project: words on one side, figure on the other. `flip` swaps the sides. */
export const feature = (p, i) => `<div class="feature${i % 2 ? ' flip' : ''}">
<div><h2>${p.title}</h2>
<p>${p.text}</p>
<details class="facts"><summary>${p.facts.some(f => f[0] === 'Findings') ? 'Problem, method, findings and limits' : 'Problem, method and limits'}</summary>${facts(p.facts)}</details>
<p${p.links.length > 1 ? ' class="actions"' : ''}>${links(p.links, ' ', 'go')}</p></div>
<figure class="fig">${p.figure}</figure>
</div>`;

/* The path of a code change, with a check at each step, and the work that tests the checks underneath. */
export const path = ({ title, steps, base }) => `<div class="path-map"><h2>${title}</h2>
<ol class="flow">${steps.map(([question, name, work]) => `<li><strong>${question}</strong><span>${name}</span><small>${work}</small></li>`).join('')}</ol>
<p class="base"><strong>${base[0]}</strong><span>${base[1]}</span><small>${base[2]}</small></p></div>`;

/* A process in a figure: [step, what happens]. */
export const process = (label, steps) => `<ol class="process" aria-label="${label}">${steps.map(([step, text]) => `<li><strong>${step}</strong><span>${text}</span></li>`).join('')}</ol>`;

/* Bars out of 100 with their values: [name, percent, main]. */
export const bars = (title, items) => `<div class="bars"><p>${title}</p><dl>${items.map(([name, n, main]) => `<div${main ? ' class="main"' : ''}><dt>${name}</dt><dd><i style="--v:${n}%"></i><b>${n}%</b></dd></div>`).join('')}</dl></div>`;

export const numbers = items => facts(items, 'nums');
export const note = (strong, text) => `<figcaption class="note"><strong>${strong}</strong> ${text}</figcaption>`;

/* Lines of code with a risk bar beside each: [code, percent, marked]. */
export const codeRisk = lines => `<div class="hd"><span>Python code</span><span>Fault risk</span></div><ol class="code">${lines.map(([code, risk, hot]) => `<li${hot ? ' class="hot"' : ''}><code>${code}</code><i style="--r:${risk}%"></i></li>`).join('')}</ol>`;

export const table = (caption, columns, rows) => `<table><caption>${caption}</caption><thead><tr>${columns.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map(([name, ...cells]) => `<tr><th scope="row">${name}</th>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

export const trio = (title, items) => `<div class="inter"><h2>${title}</h2>
${list(items.map(t => `<li><h3>${t.title}</h3><p>${t.text} ${link(...t.link)}</p></li>`), 'trio')}</div>`;
