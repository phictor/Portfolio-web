import { facts, list } from './text.mjs';

const art = inner => `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;

export const tiles = items => list(items.map(t => `<li style="--t:${t.colour}">${art(t.art)}
<div><h2>${t.title}</h2><p class="kind">${t.stage}</p><p>${t.text}</p>${facts(t.facts)}</div></li>`), 'tiles');

export const firms = items => list(items.map(([name, role, text]) => `<li><h2>${name}</h2><p class="kind">${role}</p><p>${text}</p></li>`), 'firms', 'Companies I founded');
