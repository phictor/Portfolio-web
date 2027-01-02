/* The pictures, one per page, chosen by `scene` in each page file. Each is a list of [depth, drawing], far to near. */
import { rnd, f, box, poly, win, tree, palm, row, hill, cloud, cocoaHouse, mapoHall, haze, g, line, woods, block } from './draw.js';

/* Stars, sun, moon, clouds and birds: the same sky on every page. */
function skyLayers() {
  let sky = '';
  for (let i = 0; i < 90; i++) sky += `<circle cx="${f(rnd() * 1700 - 50)}" cy="${f(rnd() * 760 - 480)}" r="${f(.8 + rnd() * 1.7)}" class="star"/>`;
  for (const id of ['sun', 'moon']) sky += `<g id="${id}"><circle r="${id === 'sun' ? 128 : 84}" class="glow"/><circle r="${id === 'sun' ? 82 : 50}" class="orb"/></g>`;
  return [[.02, sky], [.05, cloud(1230, 96, 58) + cloud(720, 128, 34) + '<g class="birds"><path d="M1262 176q12-13 22 0q10-13 22 0" class="bird"/><path d="M1322 150q9-10 17 0q8-10 17 0" class="bird"/><path d="M1306 206q8-9 15 0q7-9 15 0" class="bird"/></g>']];
}
const hills = [.1, hill(330, 30, 1, 'h1') + hill(382, 26, 3.2, 'h2')];

const scenes = {
  city: () => [hills, [.2, cocoaHouse()], [.26, mapoHall()],
    ...[[404, 48, 12, .4, 46], [444, 66, 14, 2.2, 28], [500, 94, 16, 4, 12], [570, 136, 14, 1, 0]].map(([y, w, a, p, n], i) => [.34 + i * .16, haze(n, row(1600, y, w, a, p))])],

  /* Research: an observatory above the forest, under a graph of linked points */
  graph: () => {
    const pts = [[930, 300], [1010, 222], [1090, 318], [1150, 236], [1262, 206], [1322, 292], [1408, 226], [1486, 300], [1420, 356], [1540, 214]];
    const net = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4], [4, 5], [3, 5], [4, 6], [5, 6], [6, 7], [5, 8], [7, 8], [6, 9], [7, 9]].map(([a, b]) => line(`M${pts[a]}L${pts[b]}`, 2.5, 'net')).join('') + pts.map(([x, y], n) => `<circle cx="${x}" cy="${y}" r="${n % 3 ? 7 : 11}" class="node"/>`).join('');
    const dome = box(1150, 424, 130, 90, 'w') + box(1250, 424, 30, 90, 'sh') + '<path d="M1140 426a75 75 0 0 1 150 0z" class="b2"/><path d="M1206 354l24-4 8 76h-24z" class="win"/>' + box(1136, 420, 158, 9, 'w') + [1166, 1196, 1222].map(x => win(x, 446, 13, 22)).join('') + box(1280, 456, 90, 60, 'w') + [1294, 1320, 1346].map(x => win(x, 472, 12, 16)).join('') + box(1276, 450, 98, 8, 'c1');
    return [hills, [.16, net], [.24, haze(34, woods(448, 46, 14, 1))], [.3, dome], [.46, haze(16, hill(505, 14, 2, 't2') + woods(496, 66, 12, 3))], [.7, hill(585, 12, 5, 't1') + woods(570, 98, 10, 4)]];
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
    return [hills, [.2, haze(30, woods(452, 50, 10, 1))], [.28, hall], [.34, haze(8, low)], [.46, hill(506, 6, 1, 't3') + '<path d="M1150 492h52q-20 70-190 160H770Q1090 560 1150 492z" class="path"/>'], [.62, [40, 330, 620, 860, 1330, 1500].map((x, n) => tree(x, 512 + n % 2 * 14, 74)).join('') + palm(1040, 486, 70) + palm(1290, 486, 70)], [.82, hill(604, 8, 3, 't2')]];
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
    const boat = `<g class="boat">${g(300, 208, .6, '<g class="hull"><path d="M690 576h120l-18 24h-84z" class="c1"/><path d="M746 570v-66l46 60z" class="w"/><path d="M740 570v-54l-34 48z" class="rg"/></g>')}</g>`;
    return [hills, [.18, haze(30, far)], [.26, wave], [.3, boat], [.36, b]];
  },

  /* Service: the civic hall on its hill, above the town */
  hall: () => [hills, [.2, '<path d="M690 640Q920 452 1130 446T1640 640z" class="t2"/>' + g(497, 90, .95, mapoHall())], [.34, haze(34, row(1600, 490, 46, 8, .4))], [.5, haze(14, row(1600, 526, 72, 10, 2.2))], [.76, row(1600, 588, 118, 10, 1)]],

  /* Career: a road through the hills towards the city, with a marker at each stage */
  road: () => {
    const post = (x, y, k, c) => g(x, y, k, box(-2.5, -70, 5, 70, 'w') + poly([[2, -70], [46, -57], [2, -44]], c));
    return [hills, [.16, haze(40, g(720, 236, .46, cocoaHouse()) + row(1600, 440, 34, 6, 1.3))], [.28, haze(24, hill(462, 16, 1.4, 't3'))], [.42, haze(8, hill(498, 18, 3.4, 't2')) + '<path d="M1226 448q70 16 20 34t-220 40-330 60-250 80h420q60-60 260-88t190-62-96-64z" class="road"/><path d="M1230 452q58 14 6 32t-200 42-270 62-190 74" class="dash"/>'], [.5, post(1300, 470, .5, 'c2') + post(1160, 512, .7, 'c0') + post(860, 560, 1, 'c1') + palm(1420, 440, 80) + palm(1500, 462, 62) + tree(240, 486, 60) + tree(330, 500, 46) + palm(120, 474, 60)], [.74, [980, 1120, 1290, 1460, 1580].map((x, n) => tree(x, 570 + n % 2 * 16, 84)).join('') + tree(60, 566, 90)]];
  },

  /* Columns: a newspaper stand by the road, with the day's papers pegged up */
  press: () => {
    const paper = (x, y, k, c) => g(x, y, k, box(0, 0, 44, 58, 'w') + box(5, 6, 34, 7, c) + box(5, 18, 15, 16, 'b2') + [18, 24, 30].map(v => box(24, v, 15, 2.5, 'sh')).join('') + [40, 46, 52].map(v => box(5, v, 34, 2.5, 'sh')).join(''));
    const inks = ['c1', 'b1', 'c2', 'c0', 'b1', 'c1', 'c2'];
    let stand = box(1010, 336, 10, 190, 'dr') + box(1340, 336, 10, 190, 'dr') + box(1020, 346, 320, 122, 'h3') + line('M1020 358h320M1020 424h320', 2);
    for (let n = 0; n < 6; n++) stand += paper(1030 + n * 51, 358, .98, inks[n]) + (n < 6 ? paper(1034 + n * 51, 424, .74, inks[n + 1]) : '');
    for (let n = 0; n < 10; n++) { const x = 990 + n * 38; stand += poly([[x + (n < 5 ? 14 : 0) , 292], [x + 38 - (n < 5 ? 0 : 14), 292], [x + 38, 340], [x, 340]], n % 2 ? 'w' : 'c1') + `<path d="M${x} 340h38a19 15 0 0 1-38 0z" class="${n % 2 ? 'w' : 'c1'}"/>`; }
    stand += box(1000, 468, 360, 14, 'c2') + box(1012, 482, 336, 52, 'w') + box(1290, 482, 58, 52, 'sh');
    for (const [x, n] of [[1030, 4], [1100, 6], [1172, 3], [1240, 5]]) for (let v = 0; v < n; v++) stand += box(x + v % 2 * 3, 463 - v * 5, 52, 4.5, v % 2 ? 'b2' : 'w');
    const board = box(1424, 452, 7, 86, 'dr') + box(1478, 452, 7, 86, 'dr') + box(1412, 420, 84, 76, 'b1') + box(1420, 428, 68, 12, 'c2') + [448, 458, 468, 478].map(v => box(1420, v, v === 478 ? 40 : 68, 4, 'w')).join('');
    return [hills, [.18, g(720, 232, .46, cocoaHouse())], [.24, haze(36, row(1600, 452, 42, 8, 1.1))], [.36, haze(14, woods(468, 60, 8, 2))], [.46, hill(520, 4, 1, 't3') + '<path d="M-300 566Q600 540 1900 562V900H-300z" class="road"/><path d="M-300 596Q600 574 1900 592" class="dash"/>'], [.5, stand + board + palm(930, 420, 84)], [.8, haze(0, hill(612, 6, 2, 't2')) + tree(60, 560, 90) + tree(720, 580, 60) + tree(1580, 566, 84)]];
  },

  /* Privacy: quiet woods */
  woods: () => [hills, [.24, haze(38, woods(440, 44, 14, 1))], [.42, haze(18, hill(496, 16, 2, 't2') + woods(490, 68, 14, 3))], [.7, hill(580, 12, 5, 't1') + woods(566, 104, 10, 4)]]
};

export const drawScene = name => [...skyLayers(), ...(scenes[name] || scenes.city)()];
export const drawRoofs = () => `<g style="--n:20%">${row(1600, 130, 84, 12, 2)}</g>` + row(1600, 210, 126, 12, 5);
