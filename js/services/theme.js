/* The two looks: light by day and dark by night in Ibadan, unless the visitor has chosen one.
   The first look is set by a few lines in the page's head (src/components/layout.mjs), before anything is drawn. */
import { root } from './page.js';
import { ibadanHour } from './time.js';

const KEY = 'look';
const natural = () => { const h = ibadanHour(); return h >= 19 || h < 6 ? 'dark' : 'light'; };
const chosen = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

export const theme = () => root.dataset.theme;
function set(look) {
  if (look === theme()) return;
  root.dataset.theme = look;
  dispatchEvent(new Event('look'));
}
/* Follow the time of day, or the choice. */
export const settle = () => set(chosen() || natural());

/* Change to the other look. Going back to the one that suits the hour forgets the choice. */
export function toggle() {
  const next = theme() === 'dark' ? 'light' : 'dark';
  try { if (next === natural()) localStorage.removeItem(KEY); else localStorage.setItem(KEY, next); } catch { /* the choice lasts for this page only */ }
  set(next);
}

/* The hour for the picture: the real one, or noon or night when the look was changed by hand. */
export const sceneHour = () => theme() === natural() ? ibadanHour() : theme() === 'dark' ? 22 : 12;
