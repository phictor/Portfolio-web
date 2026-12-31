/* The web of my work. Each point has a home and springs back to it; the points joined to one being dragged follow a little. */
import { $, motion } from '../services/page.js';

const make = (name, parent, set = {}) => { const e = parent.appendChild(document.createElementNS('http://www.w3.org/2000/svg', name)); for (const k in set) e.setAttribute(k, set[k]); return e; };

export function useWeb() {
  const box = $('web'), data = $('web-data');
  if (!box || !data) return;
  box.closest('section').hidden = false;
  const { points, joins } = JSON.parse(data.textContent), svg = make('svg', box);
  let W, H, held = null, moved = 0, heat = 1, running = false;

  const nodes = points.map(([id, name, page, kind, ...at]) => ({ id, name, page, kind, at, x: 0, y: 0, vx: 0, vy: 0 }));
  const lines = joins.map(([a, b]) => ({ a: nodes.find(n => n.id === a), b: nodes.find(n => n.id === b), el: make('line', svg) }));
  const beside = (n, m) => lines.some(l => (l.a === n && l.b === m) || (l.b === n && l.a === m));
  /* Narrow screens have their own places, in rows, so that no two names touch. */
  const home = n => { const phone = W < 480, [across, down] = n.at.slice(phone ? 2 : 0); return [W / 2 + across * (W / 2 - (phone ? 48 : 62)), H / 2 - 8 + down * (H / 2 - 40)]; };

  function light(n) {
    box.classList.toggle('on', !!n);
    nodes.forEach(m => m.el.classList.toggle('hi', !!n && (m === n || beside(n, m))));
    lines.forEach(l => l.el.classList.toggle('hi', !!n && (l.a === n || l.b === n)));
  }

  for (const n of nodes) {
    const size = { me: 13, theme: 9 }[n.kind] || 6;
    n.el = make('g', svg, { class: `point ${n.kind}` });
    make('circle', n.el, { r: 22, class: 'reach' });
    make('circle', n.el, { r: size });
    make('text', n.el, { y: size + 17 }).textContent = n.name;
    n.el.onpointerenter = () => { if (!held) light(n); };
    n.el.onpointerleave = () => { if (!held) light(null); };
    n.el.onpointerdown = e => { held = n; moved = 0; n.el.setPointerCapture(e.pointerId); };
    n.el.onpointermove = e => {
      if (held !== n) return;
      const area = svg.getBoundingClientRect(), x = e.clientX - area.left, y = e.clientY - area.top;
      moved += Math.abs(x - n.x) + Math.abs(y - n.y) > 5 ? 10 : 0;
      if (!moved) return;
      n.x = x; n.y = y; wake();
    };
    n.el.onpointerup = () => { held = null; light(null); wake(); if (!moved) location.href = n.page; };
    n.el.onpointercancel = () => { held = null; light(null); wake(); };
  }

  function step() {
    for (const n of nodes) {
      if (n === held) { n.vx = n.vy = 0; continue; }
      const [x, y] = home(n);
      n.vx += (x - n.x) * .03; n.vy += (y - n.y) * .03;
      if (held && moved && beside(held, n)) { const [hx, hy] = home(held); n.vx += (held.x - hx) * .012; n.vy += (held.y - hy) * .012; }
      n.x += n.vx *= .84; n.y += n.vy *= .84;
    }
    heat *= .98;
  }
  function draw() {
    for (const n of nodes) n.el.setAttribute('transform', `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`);
    for (const { a, b, el } of lines) { el.setAttribute('x1', a.x); el.setAttribute('y1', a.y); el.setAttribute('x2', b.x); el.setAttribute('y2', b.y); }
  }
  function run() { step(); draw(); if (heat > .03 || held) requestAnimationFrame(run); else running = false; }
  function wake() { heat = 1; if (motion) { if (!running) { running = true; run(); } } else { rest(); draw(); } }
  const rest = () => nodes.forEach(n => { if (n !== held) [n.x, n.y] = home(n); });
  const measure = () => { W = box.clientWidth; H = box.clientHeight; };

  measure();
  addEventListener('resize', () => { if (box.clientWidth === W && box.clientHeight === H) return; measure(); wake(); });
  if (!motion) { rest(); draw(); return; }
  /* It opens out from the middle when it is first seen. */
  nodes.forEach(n => { n.x = W / 2; n.y = H / 2 - 8; });
  draw();
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); wake(); } }, { threshold: .25 });
  seen.observe(box);
}
