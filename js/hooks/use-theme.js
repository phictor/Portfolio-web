/* The button in the top bar that changes the look. */
import { $ } from '../services/page.js';
import { theme, settle, toggle } from '../services/theme.js';

export function useTheme() {
  const button = $('look');
  if (!button) return;
  const label = () => { const next = `Change to the ${theme() === 'dark' ? 'light' : 'dark'} look`; button.setAttribute('aria-label', next); button.title = next; };
  button.onclick = toggle;
  addEventListener('look', label);
  settle();
  label();
  setInterval(settle, 30000);
}
