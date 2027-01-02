/* The picture, its light, the clock and the film.
   Scrolling moves the hour on: by one whole day in the light look, through the night in the dark one. The day has passed
   by the time the content covers the picture. */
import { $, root, clamp, mix, motion, onScroll, redraw } from '../services/page.js';
import { ibadanHour, clockText } from '../services/time.js';
import { theme, sceneHour } from '../services/theme.js';
import { lightAt, readable } from '../services/light.js';
import { drawScene, drawRoofs } from '../services/scenes.js';

const BAR = 56; // height of the top bar
const stops = [['Dawn', 6.4], ['Daytime', 12], ['Dusk', 18.2], ['Night', 22]];

export function useScene() {
  const hero = $('top'), scene = $('scene'), clock = $('clock'), panel = $('content'), roofs = $('roofs');
  if (!hero || !scene || !clock) return;
  const home = !hero.classList.contains('mini'), small = innerWidth < 641;

  /* Phones: keep both landmarks in view on the home page, and move in on the other pictures. */
  const left = small ? 70 : 0;
  const svg = (inner, height, view = `${left} 0 1600`) => `<svg viewBox="${view} ${height}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inner}</svg>`;
  const layers = drawScene(scene.dataset.scene);
  scene.innerHTML = layers.map(l => svg(l[1], 620, small && !home ? '620 0 1130' : undefined)).join('');
  if (roofs) roofs.innerHTML = svg(drawRoofs(), 300);

  const orb = (id, s, x0, x1, r) => $(id).setAttribute('transform', `translate(${mix(x0, x1, s).toFixed(1)} ${(470 - Math.sin(s * Math.PI) * r).toFixed(1)})`);
  let painted = '';
  function paint(hour) {
    const h = readable(hour), { id, vars } = lightAt(h);
    if (id !== painted) { painted = id; for (const k in vars) hero.style.setProperty('--' + k, vars[k]); }
    orb('sun', clamp((h - 5.2) / 13.6), 740, 1240, 330);
    orb('moon', clamp(((h + 24 - 18.6) % 24) / 11), 960, 1330, 340);
  }

  let chosen = -1, now = 12, label = '';
  const passed = () => { const end = root.scrollHeight - innerHeight; return clamp(scrollY / Math.max(1, Math.min(end, home ? hero.parentElement.offsetHeight - hero.offsetHeight : panel.offsetTop))); };
  /* Hours that pass while scrolling: a whole day in the light look; in the dark one, only what is left of the night. */
  const span = () => { const left = (28.5 - now) % 24; return theme() === 'light' ? 24 : left < 10 ? left : 0; };
  function film() {
    const p = motion ? passed() : 0, h = (now + p * span()) % 24, text = p > 0 && p < 1 ? clockText(h, 5) : label;
    paint(h);
    if (clock.textContent !== text) { clock.textContent = text; clock.setAttribute('aria-label', text + '. Change the time of day'); }
  }
  function tick() {
    now = chosen < 0 ? sceneHour() : stops[chosen][1];
    const stop = stops.find(s => s[1] === now);
    label = chosen < 0 && !(stop && now !== ibadanHour()) ? clockText(now) : stop[0] + ' in Ibadan';
    film();
  }
  clock.onclick = () => { const n = stops.findIndex(s => s[1] > now + .1); chosen = n < 0 ? 0 : n; tick(); };
  addEventListener('look', () => { chosen = -1; tick(); });
  tick();
  setInterval(tick, 20000);

  /* On wide screens the clock steps aside once the page's panel reaches it. */
  if (!home && panel) new IntersectionObserver(([e]) => clock.parentElement.classList.toggle('away', e.isIntersecting), { rootMargin: '0px 0px -' + Math.max(0, innerHeight - 184) + 'px' }).observe(panel);

  /* The arrow on the panel's edge goes once the panel starts to rise. */
  const edge = document.querySelector('.edge');
  if (edge) onScroll(() => edge.classList.toggle('met', edge.getBoundingClientRect().bottom < innerHeight - 4));

  /* The layers slide apart a little with the pointer and the scroll. */
  const sheets = [...scene.children];
  let px = 0;
  if (home && motion) {
    const pin = () => { hero.style.top = Math.min(BAR, innerHeight - hero.offsetHeight) + 'px'; };
    pin(); addEventListener('resize', pin);
  }
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { px = e.clientX / innerWidth * 2 - 1; redraw(); } });
  onScroll(() => {
    if (hero.getBoundingClientRect().bottom < 0) return;
    film();
    const p = Math.sin(passed() * Math.PI);
    sheets.forEach((e, i) => { const d = layers[i][0]; e.style.transform = `translate3d(${(-px * d * 34).toFixed(1)}px,${((1 - d) * p * 36).toFixed(1)}px,0)`; });
  });
  if (roofs) onScroll(() => {
    if (roofs.getBoundingClientRect().top < innerHeight * 1.3) roofs.style.transform = `translateY(${(clamp((root.scrollHeight - scrollY - innerHeight) / innerHeight) * 90).toFixed(1)}px)`;
  });
}
