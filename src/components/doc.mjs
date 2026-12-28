/* A page of plain sections, such as the privacy page. */
export const doc = (updated, sections) => `<div class="doc">
<p class="soft">Last updated ${updated}</p>
${sections.map(([title, ...text]) => `<section><h2>${title}</h2><div>${text.map(t => `<p>${t}</p>`).join('')}</div></section>`).join('\n')}
</div>`;
