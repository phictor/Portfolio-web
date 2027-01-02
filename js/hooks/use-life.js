/* Small movements in the picture: birds drift, palm leaves sway, the boat sails under the bridge.
   They stop when the page's panel covers the picture, and the button beside the clock stops them for good.
   Columns keep a still picture, so nothing moves behind the text. */
import { $, onScroll } from '../services/page.js';
import { withAnime } from '../services/anime.js';

const KEY = 'still', PALMS = 6;
const saved = () => { try { return localStorage.getItem(KEY) === 'yes'; } catch { return false; } };
const save = on => { try { on ? localStorage.setItem(KEY, 'yes') : localStorage.removeItem(KEY); } catch { /* private window */ } };

export function useLife() {
  const scene = $('scene'), button = $('still'), panel = $('content');
  if (!scene || !button || document.querySelector('.article') || !button.parentElement.offsetHeight) return; // no room for the button: no movement
  withAnime(animate => {
    const small = innerWidth < 641, all = [], loop = (el, how) => all.push(animate(el, { loop: true, alternate: true, ease: 'inOutSine', frameRate: 30, autoplay: false, ...how }));

    const birds = scene.querySelector('.birds');
    loop(birds, small ? { translateX: [0, -190], translateY: [0, 22], duration: 21000 } : { translateX: [0, 210], translateY: [0, -26], duration: 21000 });
    [...birds.children].forEach((e, i) => loop(e, { scaleY: [1, .45], duration: 520 + i * 90, loopDelay: 260 }));

    [...scene.children].slice(-3).flatMap(e => [...e.querySelectorAll('.fronds')]).slice(-PALMS)
      .forEach((e, i) => loop(e, { rotate: [-2.2, 2.6], duration: 2600 + i * 370 }));

    const boat = scene.querySelector('.boat');
    if (boat) {
      loop(boat, { translateX: [-1100, 1300], duration: 120000, ease: 'linear', alternate: false });
      all.at(-1).seek(small ? 77000 : 55000); // where it is in view
      loop(boat.querySelector('.hull'), { rotate: [-1.6, 1.6], duration: 1900 });
    }

    let still = saved(), covered = false, moving;
    const set = () => {
      const go = !still && !covered;
      if (go !== moving) { moving = go; all.forEach(a => go ? a.play() : a.pause()); }
      button.setAttribute('aria-label', still ? 'Play the moving picture' : 'Pause the moving picture');
      button.classList.toggle('paused', still);
    };
    button.onclick = () => { still = !still; save(still); set(); };
    button.hidden = false;
    onScroll(() => { const now = panel.getBoundingClientRect().top < innerHeight * .3; if (now !== covered) { covered = now; set(); } });
    set();
  });
}
