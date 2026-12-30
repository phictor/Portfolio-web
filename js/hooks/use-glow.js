/* Cards light up near the pointer. */
import { motion } from '../services/page.js';

export function useGlow() {
  if (!motion || !matchMedia('(hover: hover)').matches) return;
  for (const row of document.querySelectorAll('.cards')) {
    row.addEventListener('pointermove', e => {
      row.classList.add('near');
      for (const card of row.children) {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--x', `${e.clientX - box.left}px`);
        card.style.setProperty('--y', `${e.clientY - box.top}px`);
      }
    });
    row.addEventListener('pointerleave', () => row.classList.remove('near'));
  }
}
