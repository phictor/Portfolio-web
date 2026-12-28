/* The menu on small screens: opens with the button, closes with a link, Escape or a tap outside. */
import { $ } from '../services/page.js';

export function useMenu() {
  const button = $('menu'), nav = $('nav');
  if (!button || !nav) return;
  const open = v => { button.setAttribute('aria-expanded', v); nav.classList.toggle('open', v); };
  button.onclick = () => open(button.getAttribute('aria-expanded') !== 'true');
  nav.onclick = e => { if (e.target.closest('a')) open(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { open(false); button.focus(); } });
  addEventListener('click', e => { if (!e.target.closest('.bar')) open(false); });
}
