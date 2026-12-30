/* Puts the email address together from the reversed halves in the page. */
const back = s => [...s].reverse().join('');

export function useMail() {
  for (const a of document.querySelectorAll('[data-mail]')) {
    const address = a.dataset.mail.split(' ').map(back).join('@'), { subject } = a.dataset;
    a.href = `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
    if ('show' in a.dataset) a.textContent = address;
  }
}
