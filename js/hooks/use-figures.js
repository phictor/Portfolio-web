/* Research figures: the scan of the code and the 800 answers follow the scroll. */
import { $, clamp, onScroll } from '../services/page.js';

const CASES = 800, RELEASED = 766;

/* 0 when a figure arrives on screen, 1 when it is done. */
function reach(el) {
  const box = el.getBoundingClientRect(), H = innerHeight;
  return clamp((H * .92 - box.top) / Math.min(box.height + H * .1, H * .6));
}

export function useFigures() {
  const code = document.querySelector('.code'), dots = $('dots');
  if (dots) dots.innerHTML = Array.from({ length: CASES }, (_, i) => {
    const at = `cx="${i % 40 * 15 + 7.5}" cy="${(i / 40 | 0) * 15 + 7.5}"`;
    return i < RELEASED ? `<circle ${at} r="5" fill="#9fb0ff"/>` : `<circle ${at} r="4.2" fill="none" stroke="#ff9f78" stroke-width="2"/>`;
  }).join('');

  if (code) {
    const rows = [...code.children];
    onScroll(() => {
      const q = reach(code) * rows.length;
      rows.forEach((e, i) => { const v = clamp(q - i); e.querySelector('i').style.setProperty('--q', v); e.classList.toggle('now', v > 0 && v < 1); e.classList.toggle('on', v === 1); });
    });
  }
  if (dots) {
    let shown = 0;
    onScroll(() => {
      const n = Math.round(reach(dots) * CASES), all = dots.children;
      for (; shown < n; shown++) all[shown].classList.add('on');
      while (shown > n) all[--shown].classList.remove('on');
    });
  }
}
