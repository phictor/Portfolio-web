/* Bars that compare a few totals: [name, shown, value]. */
export function growth(bars) {
  const most = Math.max(...bars.map(b => b[2])), width = n => +(n / most * 100).toFixed(1);
  return `<figure><dl class="grow">${bars.map(([name, shown, value]) => `<div style="--v:${width(value)}%"><dt>${name}</dt><dd>${shown}</dd></div>`).join('')}</dl></figure>`;
}
