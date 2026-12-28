/* Draws a picture for each page (the Ibadan skyline on the home page), sets its light from the time in Nigeria, and runs the publication filter. */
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
for (const id of ['sun', 'moon']) sky += `<g id="${id}"><circle r="${id === 'sun' ? 128 : 84}" class="glow"/><circle r="${id === 'sun' ? 82 : 50}" class="orb"/></g>`;
layers.push([.02, sky], [.05, cloud(1230, 96, 58) + cloud(720, 128, 34) + '<path d="M1262 176q12-13 22 0q10-13 22 0M1322 150q9-10 17 0q8-10 17 0M1306 206q8-9 15 0q7-9 15 0" class="bird"/>']);
const haze = (n, o) => `<g style="--n:${n}%">${o}</g>`;
const g = (x, y, k, o) => `<g transform="translate(${x} ${y}) scale(${k})">${o}</g>`;
const line = (d, w, c = 'ln2') => `<path d="${d}" stroke-width="${w}" class="${c}"/>`;
const hills = [.1, hill(330, 30, 1, 'h1') + hill(382, 26, 3.2, 'h2')];
const ground = (b, a, p, c) => hill(b, a, p, c);
function woods(y, z, amp, ph) { // a line of trees and palms
  let o = '';
  for (let x = -280 - rnd() * z; x < 1860; x += z * (.5 + rnd() * .5)) { const Y = y + Math.sin(x / 210 + ph) * amp + rnd() * z * .2; o += rnd() < .24 ? palm(x, Y - z * .5, z * .8) : tree(x, Y, z * (.8 + rnd() * .5)); }
  return o;
}
function block(x, y, w, h, c, cw = 13, ch = 17) { // a tower with windows
  let o = box(x, y, w, h, c) + box(x + w * .78, y, w * .22, h, 'sh');
  for (let v = y + 12; v < y + h - 10; v += ch) for (let u = x + 8; u < x + w - 12; u += cw) o += win(u, v, cw * .55, ch * .5);
  return o;
}

/* One picture per page. Each is a list of [depth, drawing], far to near. */
const scenes = {
  city: () => [hills, [.2, cocoaHouse()], [.26, mapoHall()],
    ...[[404, 48, 12, .4, 46], [444, 66, 14, 2.2, 28], [500, 94, 16, 4, 12], [570, 136, 14, 1, 0]].map(([y, w, a, p, n], i) => [.34 + i * .16, haze(n, row(1600, y, w, a, p))])],

  /* Research: an observatory above the forest, under a graph of linked points */
  graph: () => {
    const pts = [[930, 300], [1010, 222], [1090, 318], [1150, 236], [1262, 206], [1322, 292], [1408, 226], [1486, 300], [1420, 356], [1540, 214]];
    const net = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4], [4, 5], [3, 5], [4, 6], [5, 6], [6, 7], [5, 8], [7, 8], [6, 9], [7, 9]].map(([a, b]) => line(`M${pts[a]}L${pts[b]}`, 2.5, 'net')).join('') + pts.map(([x, y], n) => `<circle cx="${x}" cy="${y}" r="${n % 3 ? 7 : 11}" class="node"/>`).join('');
    const dome = box(1150, 424, 130, 90, 'w') + box(1250, 424, 30, 90, 'sh') + '<path d="M1140 426a75 75 0 0 1 150 0z" class="b2"/><path d="M1206 354l24-4 8 76h-24z" class="win"/>' + box(1136, 420, 158, 9, 'w') + [1166, 1196, 1222].map(x => win(x, 446, 13, 22)).join('') + box(1280, 456, 90, 60, 'w') + [1294, 1320, 1346].map(x => win(x, 472, 12, 16)).join('') + box(1276, 450, 98, 8, 'c1');
    return [hills, [.16, net], [.24, haze(34, woods(448, 46, 14, 1))], [.3, dome], [.46, haze(16, ground(505, 14, 2, 't2') + woods(496, 66, 12, 3))], [.7, ground(585, 12, 5, 't1') + woods(570, 98, 10, 4)]];
  },

  /* Teaching: a campus with lecture halls, a lawn and a path */
  campus: () => {
    let hall = box(880, 350, 600, 130, 'w') + box(870, 340, 620, 12, 'c1');
    for (let x = 900; x < 1465; x += 33) if (x < 1100 || x > 1235) hall += win(x, 368, 17, 34) + win(x, 424, 17, 34);
    hall += box(1100, 318, 150, 162, 'w') + poly([[1086, 320], [1175, 268], [1264, 320]], 'c0') + poly([[1175, 268], [1264, 320], [1210, 320]], 'sh') + '<circle cx="1175" cy="302" r="10" class="win"/>';
    for (let n = 0; n < 5; n++) hall += box(1110 + n * 30, 336, 11, 144, 'w') + box(1121 + n * 30, 336, 15, 144, 'win');
    hall += box(1092, 476, 166, 8, 'w') + box(1080, 484, 190, 9, 'w');
    let low = box(120, 446, 430, 60, 'w') + box(108, 436, 454, 12, 'c2');
    for (let x = 140; x < 530; x += 34) low += win(x, 462, 19, 26);
    return [hills, [.2, haze(30, woods(452, 50, 10, 1))], [.28, hall], [.34, haze(8, low)], [.46, ground(506, 6, 1, 't3') + '<path d="M1150 492h52q-20 70-190 160H770Q1090 560 1150 492z" class="path"/>'], [.62, [40, 330, 620, 860, 1330, 1500].map((x, n) => tree(x, 512 + n % 2 * 14, 74)).join('') + palm(1040, 486, 70) + palm(1290, 486, 70)], [.82, ground(604, 8, 3, 't2')]];
  },

  /* Publications: a skyline made of books */
  books: () => {
    const shelf = (x0, x1, lo, hi, wide, base) => { let o = ''; const cs = ['c1', 'b1', 'w', 'c2', 'b2', 'c5', 't2', 'rg'];
      for (let x = x0, last = -1; x < x1;) { let q; do q = rnd() * cs.length | 0; while (q === last); last = q;
        const w = wide * (.6 + rnd() * .8), h = lo + rnd() * (hi - lo), y = base - h, pale = 'w rg b2'.includes(cs[q]), ink = pale ? 'b1' : 'w';
        o += box(x, y, w, h + 60, cs[q]) + box(x + w * .8, y, w * .2, h + 60, 'sh') + box(x, y + h * .1, w * .8, 5, ink) + box(x, y + h * .1 + 10, w * .8, 2.5, ink);
        for (let v = y + h * .32; v < y + h * .7; v += 16) o += win(x + w * .2, v, w * .16, 8) + win(x + w * .48, v, w * .16, 8);
        x += w + 2; } return o; };
    const open = '<path d="M1240 300q-60-34-130-14v104q70-18 130 14z" class="w"/><path d="M1240 300q60-34 130-14v104q-70-18-130 14z" class="w"/><path d="M1240 300q60-34 130-14v104q-70-18-130 14z" class="sh"/>' + [0, 1, 2, 3].map(n => line(`M1128 ${312 + n * 18}q50-10 94 8M1258 ${320 + n * 18}q44-18 94-8`, 3, 'ln3')).join('');
    return [hills, [.18, haze(46, shelf(760, 1900, 110, 215, 60, 600))], [.3, open + haze(26, box(1090, 396, 300, 30, 'c1') + box(1106, 426, 270, 30, 'b1') + box(1084, 456, 310, 180, 'c2'))], [.44, haze(18, shelf(-300, 1900, 70, 140, 48, 590))], [.7, shelf(-300, 1900, 30, 96, 64, 624)]];
  },

  /* Products: towers and a cable bridge over the lagoon */
  bridge: () => {
    const far = [[690, 420, 70], [770, 372, 60], [842, 330, 74], [930, 396, 80], [1290, 300, 78], [1378, 236, 70], [1458, 340, 86], [1554, 280, 76], [1640, 380, 90], [40, 446, 70], [130, 432, 60], [210, 456, 84], [400, 440, 64], [480, 452, 90]].map(([x, y, w], n) => block(x, y, w, 520 - y, ['w', 'b2', 'b1', 'rg'][n % 4])).join('');
    let b = box(-300, 500, 2300, 12, 'w') + box(-300, 512, 2300, 6, 'sh');
    for (let n = 1; n < 10; n++) b += line(`M1130 ${250 + n * 11}L${1130 - n * 44} 500M1130 ${250 + n * 11}L${1130 + n * 44} 500`, 2);
    b += poly([[1122, 236], [1138, 236], [1152, 590], [1108, 590]], 'w') + poly([[1132, 236], [1138, 236], [1152, 590], [1136, 590]], 'sh');
    for (const x of [-100, 120, 340, 560, 1560]) b += box(x, 512, 16, 70, 'w');
    for (const [x, c] of [[300, 'c1'], [520, 'b1'], [900, 'c2'], [1330, 'c0']]) b += box(x, 488, 34, 9, c) + box(x + 7, 481, 18, 8, c);
    let wave = box(-300, 520, 2300, 200, 'sea');
    for (let n = 0; n < 46; n++) { const x = rnd() * 1800 - 100, y = 532 + rnd() * 84; wave += line(`M${f(x)} ${f(y)}h${f(20 + rnd() * 70)}`, 3, 'wave'); }
    const boat = '<path d="M690 576h120l-18 24h-84z" class="c1"/><path d="M746 570v-66l46 60z" class="w"/><path d="M740 570v-54l-34 48z" class="rg"/>';
    return [hills, [.18, haze(30, far)], [.26, wave], [.36, b], [.7, boat]];
  },

  /* Service: the civic hall on its hill, above the town */
  hall: () => [hills, [.2, '<path d="M690 640Q920 452 1130 446T1640 640z" class="t2"/>' + g(497, 90, .95, mapoHall())], [.34, haze(34, row(1600, 490, 46, 8, .4))], [.5, haze(14, row(1600, 526, 72, 10, 2.2))], [.76, row(1600, 588, 118, 10, 1)]],

  /* Career: a road through the hills towards the city, with a marker at each stage */
  road: () => {
    const post = (x, y, k, c) => g(x, y, k, box(-2.5, -70, 5, 70, 'w') + poly([[2, -70], [46, -57], [2, -44]], c));
    return [hills, [.16, haze(40, g(720, 236, .46, cocoaHouse()) + row(1600, 440, 34, 6, 1.3))], [.28, haze(24, ground(462, 16, 1.4, 't3'))], [.42, haze(8, ground(498, 18, 3.4, 't2')) + '<path d="M1226 448q70 16 20 34t-220 40-330 60-250 80h420q60-60 260-88t190-62-96-64z" class="road"/><path d="M1230 452q58 14 6 32t-200 42-270 62-190 74" class="dash"/>'], [.5, post(1300, 470, .5, 'c2') + post(1160, 512, .7, 'c0') + post(860, 560, 1, 'c1') + palm(1420, 440, 80) + palm(1500, 462, 62) + tree(240, 486, 60) + tree(330, 500, 46) + palm(120, 474, 60)], [.74, [980, 1120, 1290, 1460, 1580].map((x, n) => tree(x, 570 + n % 2 * 16, 84)).join('') + tree(60, 566, 90)]];
  },

  /* Privacy: quiet woods */
  woods: () => [hills, [.24, haze(38, woods(440, 44, 14, 1))], [.42, haze(18, ground(496, 16, 2, 't2') + woods(490, 68, 14, 3))], [.7, ground(580, 12, 5, 't1') + woods(566, 104, 10, 4)]]
};
const scene = document.getElementById('scene');
if (scene) layers.push(...(scenes[scene.dataset.scene] || scenes.city)());

const small = innerWidth < 641, near = small && !!scene?.dataset.scene; // phones: keep both landmarks in view, or move in on the other pictures
const svg = (inner, h, close) => `<svg viewBox="${close ? '500 0 1130' : (small ? 70 : 0) + ' 0 1600'} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inner}</svg>`;
if (scene) scene.innerHTML = layers.map(l => svg(l[1], 620, near)).join('');
if (document.getElementById('roofs')) document.getElementById('roofs').innerHTML = svg(`<g style="--n:20%">${row(1600, 130, 84, 12, 2)}</g>` + row(1600, 210, 126, 12, 5), 300);

/* Light: every colour is a function of the hour, so the picture matches the time in Ibadan. Nigeria is UTC+1 all year. */
const $ = id => document.getElementById(id), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const root = document.documentElement, hero = $('top'), clock = $('clock');
const mini = !!hero && hero.classList.contains('mini');
const cine = !matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.toggle('cine', cine);
const names = ['s1', 's2', 's3', 'haze', 'dark', 'orb', 'win', 'lit', 'cloud'];
const looks = {
  dawn: ['#a9b0ff', '#ffd3cf', '#ffedcb', '#f1c3cf', '#232f86', '#fff4d6', '#39408a', '#39408a', '#ffece4', 0, 0],
  day: ['#86adff', '#cfdcff', '#ffe7d8', '#c3cffa', '#232f86', '#fffaf0', '#39408a', '#39408a', '#ffffff', 0, 0],
  dusk: ['#232a86', '#a8427f', '#ffa25e', '#b9568a', '#3b1d63', '#ffe6ad', '#4a2a6b', '#ffd88c', '#d97796', 34, 0],
  night: ['#080c2c', '#161d58', '#3b3a88', '#2a2f78', '#0b1040', '#f1efff', '#171b52', '#ffcf7a', '#2b3274', 58, 1]
};
const keys = [[0, 'night'], [4.6, 'night'], [6, 'dawn'], [7.2, 'dawn'], [8.6, 'day'], [16.2, 'day'], [17.8, 'dusk'], [18.7, 'dusk'], [20, 'night'], [24, 'night']];
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const lum = c => c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const ratio = (a, b) => { const x = lum(a) + .05, y = lum(b) + .05; return x > y ? x / y : y / x; };
const NAVY = rgb('#171d4d'), WHITE = [255, 255, 255];
const ink = sky => ratio(NAVY, sky) > ratio(WHITE, sky) ? NAVY : WHITE; // whichever reads better on this sky
/* The two sky colours behind the menu and the title. */
function skies(h) {
  const i = keys.findIndex((k, n) => h < keys[n + 1][0]), [h0, a] = keys[i], [h1, b] = keys[i + 1], t = a === b ? 0 : Math.round((h - h0) / (h1 - h0) * 40) / 40;
  return ['0', '1'].map(n => rgb(looks[a][n]).map((v, m) => Math.round(mix(v, rgb(looks[b][n])[m], t))));
}
/* At rest, step past the few minutes of sunrise and sunset when neither ink is readable (WCAG 4.5:1). */
const clear = ([a, b]) => ink(a) === ink(b) && ratio(ink(a), a) >= 4.6 && ratio(ink(b), b) >= 4.6;
function readable(h) {
  for (let n = 0; n < 40 && !clear(skies(h)); n++) h = (h + .05) % 24;
  return h;
}
let lit = '';
function light(hour) {
  const h = readable(hour), i = keys.findIndex((k, n) => h < keys[n + 1][0]);
  const [h0, a] = keys[i], [h1, b] = keys[i + 1], t = a === b ? 0 : Math.round((h - h0) / (h1 - h0) * 40) / 40;
  if (lit !== (lit = a + b + t)) {
    const A = looks[a], B = looks[b], set = (k, v) => hero.style.setProperty('--' + k, v), sky = [];
    names.forEach((k, n) => { const x = rgb(A[n]), y = rgb(B[n]), c = x.map((v, m) => Math.round(mix(v, y[m], t))); if (n < 2) sky.push(c); set(k, `rgb(${c})`); });
    set('d', mix(A[9], B[9], t) + '%'); set('star', mix(A[10], B[10], t));
    const text = ink(sky[1]);
    set('nav', `rgb(${ink(sky[0])})`); set('hi', `rgb(${text})`); set('btn', text === NAVY ? '#fff' : '#171d4d');
    hero.dataset.time = t < .5 ? a : b;
  }
  const orb = (id, s, x0, x1, r) => { const u = s * Math.PI; $(id).setAttribute('transform', `translate(${f(mix(x0, x1, s))} ${f(470 - Math.sin(u) * r * (near ? .6 : 1))})`); };
  orb('sun', clamp((h - 5.2) / 13.6), 740, 1240, 330);
  orb('moon', clamp(((h + 24 - 18.6) % 24) / 11), 960, 1330, 340);
}
const stops = [['Dawn', 6.4], ['Daytime', 12], ['Dusk', 18.2], ['Night', 22]];
let chosen = -1, now = 12;
let label = '';
const say = t => { label = clock.textContent = t; clock.setAttribute('aria-label', t + '. Change the time of day'); };
function tick() {
  const [h, m] = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Africa/Lagos' }).format(new Date()).split(':');
  now = chosen < 0 ? +h + m / 60 : stops[chosen][1];
  say(chosen < 0 ? `${h % 12 || 12}:${m} ${h < 12 ? 'am' : 'pm'} in Ibadan` : stops[chosen][0] + ' in Ibadan');
  if (cine) film(); else light(now);
}
/* The film: scrolling moves the hour on. A whole day passes on the home page, half a day on the others. At the top it is the real time again. */
function film() {
  const far = Math.max(1, Math.min(hero.offsetHeight, root.scrollHeight - innerHeight)), p = clamp(scrollY / far);
  const h = (now + p * (mini ? 12 : 24)) % 24, m = Math.floor(h * 60);
  light(h);
  if (p > 0) clock.textContent = `${(m / 60 | 0) % 12 || 12}:${String(m % 60 - m % 5).padStart(2, '0')} ${m < 720 ? 'am' : 'pm'} in Ibadan`;
  else if (clock.textContent !== label) clock.textContent = label;
}
if (clock) clock.onclick = () => { const n = stops.findIndex(s => s[1] > now + .1); chosen = n < 0 ? 0 : n; tick(); };

/* The layers of the city slide apart a little with the pointer and the scroll. */
const els = scene ? [...scene.children] : [];
let px = 0;
function play() {
  if (!hero) return;
  const p = clamp(scrollY / hero.offsetHeight);
  if (hero.getBoundingClientRect().bottom < 0) return;
  film();
  els.forEach((e, i) => { const d = layers[i][0]; e.style.transform = `translate3d(${f(-px * d * 34)}px,${f((1 - d) * p * 90)}px,0)`; });
}

/* Research figures: the scan and the 800 answers follow the scroll. */
const rows = [...document.querySelectorAll('.code li')], figs = [document.querySelector('.code'), $('dots')];
const roofs = $('roofs');
let shown = 0;
function reach(el) { // 0 when the figure arrives, 1 when it is done
  const g = el.getBoundingClientRect(), H = innerHeight;
  return clamp((H * .92 - g.top) / Math.min(g.height + H * .1, H * .6));
}
function figures() {
  if (figs[0]) {
  const q = reach(figs[0]) * rows.length;
  rows.forEach((e, i) => { const v = clamp(q - i); e.querySelector('i').style.setProperty('--q', v); e.classList.toggle('now', v > 0 && v < 1); e.classList.toggle('on', v === 1); });
  const n = Math.round(reach(figs[1]) * 800), c = $('dots').children;
  for (; shown < n; shown++) c[shown].classList.add('on');
  while (shown > n) c[--shown].classList.remove('on');
  }
  if (!roofs) return;
  const b = roofs.getBoundingClientRect();
  if (b.top < innerHeight * 1.3) roofs.style.transform = `translateY(${f(clamp((root.scrollHeight - scrollY - innerHeight) / innerHeight) * 90)}px)`;
}

/* 800 test cases: 766 released, 34 abstained. */
let d = '';
for (let i = 0; i < 800; i++) { const x = i % 40 * 15 + 7.5, y = (i / 40 | 0) * 15 + 7.5; d += i < 766 ? `<circle cx="${x}" cy="${y}" r="5" fill="#9fb0ff"/>` : `<circle cx="${x}" cy="${y}" r="4.2" fill="none" stroke="#ff9f78" stroke-width="2"/>`; }
if ($('dots')) $('dots').innerHTML = d;

if (hero) { tick(); setInterval(tick, 20000); }
if (cine) {
  /* On the home page the city stays put while the links slide over it. */
  const pin = () => { if (hero && !mini) hero.style.top = Math.min(56, innerHeight - hero.offsetHeight) + 'px'; };
  pin(); addEventListener('resize', pin);
  hero?.addEventListener('focusin', e => { if (!mini && scrollY > 0 && e.target.matches(':focus-visible')) scrollTo(0, 0); });
  let queued = false;
  const frame = () => { queued = false; play(); figures(); };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  hero?.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { px = e.clientX / innerWidth * 2 - 1; ask(); } });
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  frame();
}

/* Publication filter */
const tabs = [...document.querySelectorAll('.tabs button')];
const filter = b => {
  tabs.forEach(t => t.setAttribute('aria-pressed', t === b));
  document.querySelectorAll('.year').forEach(y => {
    if ((y.id === 'selected') !== (b.value === 's')) { y.hidden = true; return; }
    let any = false;
    y.querySelectorAll('li').forEach(li => { li.hidden = !['s', 'all'].includes(b.value) && li.dataset.t !== b.value; any ||= !li.hidden; });
    y.hidden = !any;
  });
};
tabs.forEach(b => b.onclick = () => filter(b));
if (tabs[0]) filter(tabs[0]); // opens on the selection; without scripts the full list shows

/* Rows that swipe on phones can also be moved with the arrow keys */
const swipes = [...document.querySelectorAll('.themes, .tiles')];
const reachable = () => swipes.forEach(e => e.scrollWidth > e.clientWidth + 2 ? e.tabIndex = 0 : e.removeAttribute('tabindex'));
reachable(); addEventListener('resize', reachable);

/* Links to sections of the old one-page site still arrive in the right place */
const moved = { research: 'research', teaching: 'teaching', publications: 'publications', products: 'products', leadership: 'service', career: 'career' }[location.hash.slice(1)];
if (hero && !mini && moved) location.replace(moved + '.html');

/* Menu on small screens */
const menu = $('menu'), nav = $('nav');
const open = v => { menu.setAttribute('aria-expanded', v); nav.classList.toggle('open', v); };
menu.onclick = () => open(menu.getAttribute('aria-expanded') !== 'true');
nav.onclick = e => { if (e.target.closest('a')) open(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { open(false); menu.focus(); } });
addEventListener('click', e => { if (!e.target.closest('.bar')) open(false); });

const copy = document.getElementById('copy');
copy.onclick = async () => {
  try { await navigator.clipboard.writeText('adediran.emmanuel@lcu.edu.ng'); copy.textContent = 'Copied'; }
  catch { copy.textContent = 'Select the address to copy it'; }
  setTimeout(() => copy.textContent = 'Copy address', 2500);
};
}
