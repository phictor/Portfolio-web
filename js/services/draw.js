/* Drawing kit: every shape used by the pictures. Shapes are SVG text; colours come from classes in src/css/scene.css. */
let seed = 11;
export const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const f = n => n.toFixed(1);
export const box = (x, y, w, h, c, a = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" class="${c}" ${a}/>`;
export const poly = (p, c) => `<path d="M${p.map(q => q.map(f).join(' ')).join('L')}z" class="${c}"/>`;
export const win = (x, y, w, h) => box(x, y, w, h, rnd() < .62 ? 'lit' : 'win');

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
export const tree = (x, y, z) => box(x - z * .06, y, z * .12, z, 't1') + [[0, 0, .5, 2], [-.4, .18, .36, 2], [.38, .2, .34, 1], [-.14, -.14, .28, 3]].map(([a, b, r, c]) => `<circle cx="${f(x + a * z)}" cy="${f(y + b * z)}" r="${f(r * z)}" class="t${c}"/>`).join('');
export function palm(x, y, z) {
  let o = `<path d="M${f(x)} ${f(y + z * 1.6)}Q${f(x + z * .1)} ${f(y + z * .7)} ${f(x + z * .02)} ${f(y)}l${f(z * .08)} 0Q${f(x + z * .22)} ${f(y + z * .7)} ${f(x + z * .14)} ${f(y + z * 1.6)}z" class="dr"/><g class="fronds" style="transform-origin:${f(x + z * .05)}px ${f(y)}px">`;
  [[-.8, .1], [-.7, -.3], [-.3, -.55], [.35, -.55], [.8, -.25], [.85, .15], [-.45, .4], [.5, .42]].forEach(([a, b], i) => {
    const X = x + z * .05, ex = X + a * z, ey = y + b * z;
    o += `<path d="M${f(X)} ${f(y)}Q${f(X + a * z * .5)} ${f(y + b * z - z * .3)} ${f(ex)} ${f(ey)}Q${f(X + a * z * .45)} ${f(y + b * z * .7 - z * .02)} ${f(X)} ${f(y)}z" class="t${1 + i % 3}"/>`;
  });
  return o + '</g>';
}
export function row(W, y, w, amp, ph) {
  let o = '';
  for (let x = -260 - rnd() * w; x < W + 260; x += w * (1.02 + rnd() * .32)) {
    const Y = y + Math.sin(x / 230 + ph) * amp + rnd() * w * .16, q = rnd();
    if (q < .16) o += tree(x + w * .1, Y - w * .34, w * .62);
    else if (q < .27) o += palm(x + w * .05, Y - w * .62, w * .55);
    o += house(x, Y, w * (.85 + rnd() * .3));
  }
  return o;
}
export const hill = (b, a, p, c) => { let d = 'M-300 900'; for (let x = -300; x <= 1900; x += 40) d += `L${x} ${f(b + Math.sin(x / 260 + p) * a)}`; return `<path d="${d}L1900 900z" class="${c}"/>`; };
export const cloud = (x, y, z) => `<path d="M${x} ${y}h${z * 3}a${z * .42} ${z * .42} 0 0 0-${z * .3}-${z * .8}a${z * .7} ${z * .7} 0 0 0-${z * 1.25}-${z * .3}a${z * .5} ${z * .5} 0 0 0-${z * .9} ${z * .35}a${z * .4} ${z * .4} 0 0 0-${z * .55} ${z * .75}z" class="cloud"/>`;

export function cocoaHouse() {
  let o = box(1060, 96, 96, 420, 'w') + poly([[1156, 96], [1190, 112], [1190, 516], [1156, 516]], 'h3') + box(1078, 74, 60, 22, 'h3') + box(1104, 22, 4, 52, 'h3');
  for (let y = 110; y < 470; y += 14) for (let i = 0; i < 6; i++) o += win(1068 + i * 13.6, y, 11, 7);
  return o;
}
export function mapoHall() {
  let o = '<path d="M440 470Q640 262 900 470z" class="h3"/>' + box(548, 286, 236, 72, 'w') + box(750, 286, 34, 72, 'sh');
  o += poly([[532, 286], [564, 254], [768, 254], [800, 286]], 'c1') + poly([[768, 254], [800, 286], [742, 286]], 'sh');
  o += box(657, 206, 18, 50, 'w') + poly([[648, 208], [666, 184], [684, 208]], 'c1') + `<circle cx="666" cy="222" r="5" class="win"/>`;
  o += box(610, 282, 112, 76, 'win') + poly([[598, 282], [666, 242], [734, 282]], 'w') + poly([[622, 277], [666, 251], [710, 277]], 'c2');
  for (let i = 0; i < 7; i++) o += box(612 + i * 16.8, 282, 7.5, 76, 'w');
  for (const x of [560, 580, 740, 760]) o += win(x, 306, 11, 28);
  return o + box(588, 356, 156, 7, 'w') + box(578, 363, 176, 7, 'w') + box(568, 370, 196, 7, 'w');
}

export const haze = (n, o) => `<g style="--n:${n}%">${o}</g>`;
export const g = (x, y, k, o) => `<g transform="translate(${x} ${y}) scale(${k})">${o}</g>`;
export const line = (d, w, c = 'ln2') => `<path d="${d}" stroke-width="${w}" class="${c}"/>`;
export function woods(y, z, amp, ph) { // a line of trees and palms
  let o = '';
  for (let x = -280 - rnd() * z; x < 1860; x += z * (.5 + rnd() * .5)) { const Y = y + Math.sin(x / 210 + ph) * amp + rnd() * z * .2; o += rnd() < .24 ? palm(x, Y - z * .5, z * .8) : tree(x, Y, z * (.8 + rnd() * .5)); }
  return o;
}
export function block(x, y, w, h, c, cw = 13, ch = 17) { // a tower with windows
  let o = box(x, y, w, h, c) + box(x + w * .78, y, w * .22, h, 'sh');
  for (let v = y + 12; v < y + h - 10; v += ch) for (let u = x + 8; u < x + w - 12; u += cw) o += win(u, v, cw * .55, ch * .5);
  return o;
}
