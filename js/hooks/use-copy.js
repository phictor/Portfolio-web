/* The button that copies the email address in the footer. */
import { $ } from '../services/page.js';

export function useCopy() {
  const button = $('copy'), mail = document.querySelector('.mail');
  if (!button || !mail) return;
  const text = button.textContent;
  button.onclick = async () => {
    try { await navigator.clipboard.writeText(mail.textContent); button.textContent = 'Copied'; }
    catch { button.textContent = 'Select the address to copy it'; }
    setTimeout(() => { button.textContent = text; }, 2500);
  };
}
