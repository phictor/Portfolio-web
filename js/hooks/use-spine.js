/* Career lines fill with colour as the page scrolls. */
import { clamp, onScroll } from '../services/page.js';

export function useSpine() {
  for (const line of document.querySelectorAll('.spine')) onScroll(() => {
    const last = line.lastElementChild, box = line.getBoundingClientRect();
    line.style.setProperty('--h', `${last.offsetTop}px`);
    line.style.setProperty('--p', clamp((innerHeight * .72 - box.top) / Math.max(1, last.offsetTop)).toFixed(3));
  });
}
