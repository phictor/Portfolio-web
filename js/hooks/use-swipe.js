/* Rows that swipe on phones can also be moved with the arrow keys. */
export function useSwipe() {
  const rows = [...document.querySelectorAll('.themes, .tiles')];
  if (!rows.length) return;
  const update = () => rows.forEach(e => { if (e.scrollWidth > e.clientWidth + 2) e.tabIndex = 0; else e.removeAttribute('tabindex'); });
  update();
  addEventListener('resize', update);
}
