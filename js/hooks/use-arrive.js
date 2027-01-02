/* Cards rise into place, and the numbers on them count up, the first time they come on screen.
   Cards already on screen when the page opens are left alone, so nothing vanishes from view. */
import { withAnime } from '../services/anime.js';

const number = /^(?!(?:19|20)\d\d$|\d$)([\d,]+)(\+?)$/; // not years or single figures

function count(animate, el) {
  const text = el.textContent, [, digits, plus] = text.match(number), bar = el.closest('.grow div'), full = bar && parseFloat(bar.style.getPropertyValue('--v'));
  const so = { far: 0 }, end = +digits.replace(/,/g, '');
  const show = () => { el.textContent = Math.round(end * so.far).toLocaleString('en-GB') + plus; bar?.style.setProperty('--v', full * so.far + '%'); };
  show();
  animate(so, { far: 1, duration: 1300, ease: 'outCubic', onUpdate: show }).then(() => { el.textContent = text; bar?.style.setProperty('--v', full + '%'); });
}

export function useArrive() {
  withAnime(animate => {
    const below = [...document.querySelectorAll('.cards>li')].filter(e => !e.closest('details:not([open])') && e.getBoundingClientRect().top > innerHeight);
    const eye = new IntersectionObserver(seen => {
      seen.filter(s => s.isIntersecting || s.boundingClientRect.bottom < 0).forEach(({ target: card, isIntersecting }, i) => {
        eye.unobserve(card);
        card.classList.remove('wait');
        if (!isIntersecting) return;
        animate(card, { opacity: [0, 1], translateY: [26, 0], duration: 650, delay: i * 80, ease: 'outCubic' }).then(() => { card.style.opacity = card.style.transform = ''; });
        card.querySelectorAll('.grow dd,h2,h3').forEach(e => { if (number.test(e.textContent)) count(animate, e); });
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    below.forEach(e => { e.classList.add('wait'); eye.observe(e); });
  });
}
