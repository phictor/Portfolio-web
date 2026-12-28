/* Links to sections of the old one-page site still arrive on the right page. */
const moved = { research: 'research', teaching: 'teaching', publications: 'publications', products: 'products', leadership: 'service', career: 'career' };

export function useOldLinks() {
  const page = moved[location.hash.slice(1)];
  if (page && document.querySelector('.film')) location.replace(page + '.html');
}
