/* A short story beside bars that compare a few totals: [name, shown, value]. */
export function growth({ title, text, bars }) {
  const most = Math.max(...bars.map(b => b[2])), width = n => +(n / most * 100).toFixed(1);
  return `<div class="exam"><div><h2>${title}</h2>
<p>${text}</p></div>
<figure><dl class="grow">${bars.map(([name, shown, value]) => `<div style="--v:${width(value)}%"><dt>${name}</dt><dd>${shown}</dd></div>`).join('')}</dl></figure></div>`;
}
