import { facts } from './text.mjs';

/* One group: its title, summary and size stay in view; opening it shows the courses. */
const group = g => `<details><summary><span><strong>${g.title}</strong> <span>${g.text}</span> <small>${g.courses.length} courses</small></span></summary>
${facts(g.courses, 'codes')}</details>`;

export const courseList = groups => `<div class="groups">${groups.map(group).join('\n')}</div>`;
