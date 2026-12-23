/* Draws the Ibadan skyline, sets its light from the time in Nigeria, and runs the publication filter. */
{
let seed = 11;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const f = n => n.toFixed(1);
const box = (x, y, w, h, c, a = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" class="${c}" ${a}/>`;
const poly = (p, c) => `<path d="M${p.map(q => q.map(f).join(' ')).join('L')}z" class="${c}"/>`;
const win = (x, y, w, h) => box(x, y, w, h, rnd() < .62 ? 'lit' : 'win');

function house(x, y, w) {
  const h = w * .44, t = w * .33, e = w * .07, n = 2 + (rnd() * 2 | 0), k = w / 62;
  let o = box(x, y, w, h * 3, 'w') + box(x + w * .74, y, w * .26, h * 3, 'sh');
  for (let i = 0; i < n; i++) o += win(x + w * (.1 + i * .64 / n), y + h * .36, w * .13, h * .38);
  if (w > 100) o += box(x + w * .82, y + h * .5, w * .1, h * 1.4, 'dr');
  o += box(x, y, w, h * .13, 'sh');
  o += poly([[x - e, y], [x + w * .18, y - t], [x + w * .8, y - t], [x + w + e, y]], 'c' + (rnd() * 6 | 0));
  o += poly([[x + w * .8, y - t], [x + w + e, y], [x + w * .7, y]], 'sh');
  let d = '';
  for (let i = 1; i < 11; i++) d += `M${f(x - e + i * w * .073)} ${f(y)}L${f(x + w * .18 + i * w * .048)} ${f(y - t)}`;
  o += `<path d="${d}" class="ln" stroke-width="${f(k)}"/>` + box(x + w * .18, y - t - k, w * .62, k * 2, 'rg');
  if (w > 80 && rnd() < .3) { const a = x + w * .6; o += `<path d="M${f(a)} ${f(y - t)}v${f(-w * .3)}m${f(-w * .1)} ${f(w * .05)}h${f(w * .2)}m${f(-w * .16)} ${f(w * .06)}h${f(w * .12)}" stroke="var(--dark)" stroke-width="${f(k * 1.3)}" fill="none"/>`; }
  return o;
}
const tree = (x, y, z) => box(x - z * .06, y, z * .12, z, 't1') + [[0, 0, .5, 2], [-.4, .18, .36, 2], [.38, .2, .34, 1], [-.14, -.14, .28, 3]].map(([a, b, r, c]) => `<circle cx="${f(x + a * z)}" cy="${f(y + b * z)}" r="${f(r * z)}" class="t${c}"/>`).join('');
function palm(x, y, z) {
  let o = `<path d="M${f(x)} ${f(y + z * 1.6)}Q${f(x + z * .1)} ${f(y + z * .7)} ${f(x + z * .02)} ${f(y)}l${f(z * .08)} 0Q${f(x + z * .22)} ${f(y + z * .7)} ${f(x + z * .14)} ${f(y + z * 1.6)}z" class="dr"/>`;
  [[-.8, .1], [-.7, -.3], [-.3, -.55], [.35, -.55], [.8, -.25], [.85, .15], [-.45, .4], [.5, .42]].forEach(([a, b], i) => {
    const X = x + z * .05, ex = X + a * z, ey = y + b * z;
    o += `<path d="M${f(X)} ${f(y)}Q${f(X + a * z * .5)} ${f(y + b * z - z * .3)} ${f(ex)} ${f(ey)}Q${f(X + a * z * .45)} ${f(y + b * z * .7 - z * .02)} ${f(X)} ${f(y)}z" class="t${1 + i % 3}"/>`;
  });
  return o;
}
function row(W, y, w, amp, ph) {
  let o = '';
  for (let x = -260 - rnd() * w; x < W + 260; x += w * (1.02 + rnd() * .32)) {
    const Y = y + Math.sin(x / 230 + ph) * amp + rnd() * w * .16, q = rnd();
    if (q < .16) o += tree(x + w * .1, Y - w * .34, w * .62);
    else if (q < .27) o += palm(x + w * .05, Y - w * .62, w * .55);
    o += house(x, Y, w * (.85 + rnd() * .3));
  }
  return o;
}
const hill = (b, a, p, c) => { let d = 'M-300 900'; for (let x = -300; x <= 1900; x += 40) d += `L${x} ${f(b + Math.sin(x / 260 + p) * a)}`; return `<path d="${d}L1900 900z" class="${c}"/>`; };
const cloud = (x, y, z) => `<path d="M${x} ${y}h${z * 3}a${z * .42} ${z * .42} 0 0 0-${z * .3}-${z * .8}a${z * .7} ${z * .7} 0 0 0-${z * 1.25}-${z * .3}a${z * .5} ${z * .5} 0 0 0-${z * .9} ${z * .35}a${z * .4} ${z * .4} 0 0 0-${z * .55} ${z * .75}z" class="cloud"/>`;

function cocoaHouse() {
  let o = box(1060, 96, 96, 420, 'w') + poly([[1156, 96], [1190, 112], [1190, 516], [1156, 516]], 'h3') + box(1078, 74, 60, 22, 'h3') + box(1104, 22, 4, 52, 'h3');
  for (let y = 110; y < 470; y += 14) for (let i = 0; i < 6; i++) o += win(1068 + i * 13.6, y, 11, 7);
  return o;
}
function mapoHall() {
  let o = '<path d="M440 470Q640 262 900 470z" class="h3"/>' + box(548, 286, 236, 72, 'w') + box(750, 286, 34, 72, 'sh');
  o += poly([[532, 286], [564, 254], [768, 254], [800, 286]], 'c1') + poly([[768, 254], [800, 286], [742, 286]], 'sh');
  o += box(657, 206, 18, 50, 'w') + poly([[648, 208], [666, 184], [684, 208]], 'c1') + `<circle cx="666" cy="222" r="5" class="win"/>`;
  o += box(610, 282, 112, 76, 'win') + poly([[598, 282], [666, 242], [734, 282]], 'w') + poly([[622, 277], [666, 251], [710, 277]], 'c2');
  for (let i = 0; i < 7; i++) o += box(612 + i * 16.8, 282, 7.5, 76, 'w');
  for (const x of [560, 580, 740, 760]) o += win(x, 306, 11, 28);
  return o + box(588, 356, 156, 7, 'w') + box(578, 363, 176, 7, 'w') + box(568, 370, 196, 7, 'w');
}

const layers = [];
let sky = '';
for (let i = 0; i < 90; i++) sky += `<circle cx="${f(rnd() * 1700 - 50)}" cy="${f(rnd() * 760 - 480)}" r="${f(.8 + rnd() * 1.7)}" class="star"/>`;
sky += '<circle cx="930" cy="226" r="128" class="glow"/><circle cx="930" cy="226" r="82" class="orb"/>';
layers.push([.02, sky], [.05, cloud(1230, 96, 58) + cloud(720, 128, 34) + '<path d="M1262 176q12-13 22 0q10-13 22 0M1322 150q9-10 17 0q8-10 17 0M1306 206q8-9 15 0q7-9 15 0" class="bird"/>']);
layers.push([.1, hill(330, 30, 1, 'h1') + hill(382, 26, 3.2, 'h2')], [.2, cocoaHouse()], [.26, mapoHall()]);
[[404, 48, 12, .4, 46], [444, 66, 14, 2.2, 28], [500, 94, 16, 4, 12], [570, 136, 14, 1, 0]].forEach(([y, w, a, p, n], i) => layers.push([.34 + i * .16, `<g style="--n:${n}%">${row(1600, y, w, a, p)}</g>`]));

const shift = innerWidth < 700 ? 70 : 0; // keeps both landmarks in view on phones
const svg = (inner, h) => `<svg viewBox="${shift} 0 1600 ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inner}</svg>`;
const scene = document.getElementById('scene');
scene.innerHTML = layers.map(l => svg(l[1], 620)).join('');
document.getElementById('roofs').innerHTML = svg(`<g style="--n:20%">${row(1600, 130, 84, 12, 2)}</g>` + row(1600, 210, 126, 12, 5), 300);

/* Light: Nigeria is UTC+1 all year. The button steps through the day. */
const hero = document.getElementById('top'), clock = document.getElementById('clock'), order = ['dawn', 'day', 'dusk', 'night'];
let chosen = null;
function tick() {
  const now = new Date();
  const h = +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Africa/Lagos' }).format(now);
  hero.dataset.time = chosen || (h < 5 || h >= 19 ? 'night' : h < 8 ? 'dawn' : h < 17 ? 'day' : 'dusk');
  clock.textContent = chosen ? { dawn: 'Dawn', day: 'Daytime', dusk: 'Dusk', night: 'Night' }[chosen] + ' in Ibadan' : new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Africa/Lagos' }).format(now) + ' in Ibadan';
}
clock.onclick = () => { chosen = order[(order.indexOf(hero.dataset.time) + 1) % 4]; tick(); };
tick(); setInterval(tick, 20000);

/* Depth: layers drift with the pointer and the scroll. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const els = [...scene.children];
  let px = 0, queued = false;
  const move = () => { queued = false; const s = Math.min(scrollY, innerHeight); els.forEach((e, i) => { const d = layers[i][0]; e.style.transform = `translate3d(${f(-px * d * 34)}px,${f(s * (1 - d / .82) * .3)}px,0)`; }); };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { px = e.clientX / innerWidth * 2 - 1; ask(); } });
  addEventListener('scroll', ask, { passive: true });
}

/* 800 test cases: 766 released, 34 abstained. */
let d = '';
for (let i = 0; i < 800; i++) { const x = i % 40 * 15 + 7.5, y = (i / 40 | 0) * 15 + 7.5; d += i < 766 ? `<circle cx="${x}" cy="${y}" r="5" fill="#9fb0ff"/>` : `<circle cx="${x}" cy="${y}" r="4.2" fill="none" stroke="#ff9f78" stroke-width="2"/>`; }
document.getElementById('dots').innerHTML = d;

/* Publication filter */
const tabs = [...document.querySelectorAll('.tabs button')];
tabs.forEach(b => b.onclick = () => {
  tabs.forEach(t => t.setAttribute('aria-pressed', t === b));
  document.querySelectorAll('.year').forEach(y => {
    let any = false;
    y.querySelectorAll('li').forEach(li => { li.hidden = b.value !== 'all' && li.dataset.t !== b.value; any ||= !li.hidden; });
    y.hidden = !any;
  });
});

const copy = document.getElementById('copy');
copy.onclick = async () => {
  try { await navigator.clipboard.writeText('adediran.emmanuel@lcu.edu.ng'); copy.textContent = 'Copied'; }
  catch { copy.textContent = 'Select the address to copy it'; }
  setTimeout(() => copy.textContent = 'Copy address', 2500);
};
}
