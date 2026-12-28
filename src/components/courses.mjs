import { facts, list } from './text.mjs';

/* One group: its title, summary and size stay in view; opening it shows the courses. */
const group = g => `<details><summary><span><strong>${g.title}</strong> <span>${g.text}</span> <small>${g.courses.length} courses</small></span></summary>
${facts(g.courses, 'codes')}${g.supervision ? `\n<div class="more"><h3>Research supervision</h3><p>${g.supervision.text}</p>${list(g.supervision.areas.map(a => `<li>${a}</li>`), 'ticks')}</div>` : ''}</details>`;

export const courseList = groups => `<div class="groups">${groups.map(group).join('\n')}</div>`;
