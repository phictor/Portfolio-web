/* The publication filter. It opens on the selection; without scripts the full list shows. */
export function useFilter() {
  const tabs = [...document.querySelectorAll('.list .tabs button')], groups = [...document.querySelectorAll('.year')];
  if (!tabs.length) return;
  function show(tab) {
    tabs.forEach(t => t.setAttribute('aria-pressed', t === tab));
    for (const group of groups) {
      const items = [...group.querySelectorAll('li')], selection = group.id === 'selected';
      items.forEach(li => { li.hidden = !['s', 'all'].includes(tab.value) && li.dataset.t !== tab.value; });
      group.hidden = selection !== (tab.value === 's') || items.every(li => li.hidden);
    }
  }
  tabs.forEach(t => { t.onclick = () => show(t); });
  show(tabs[0]);
}
