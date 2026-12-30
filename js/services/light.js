/* Light: every colour is a function of the hour. Nothing here touches the page. */
import { mix } from './page.js';

const names = ['s1', 's2', 's3', 'haze', 'dark', 'orb', 'win', 'lit', 'cloud'];
const looks = {
  dawn: ['#a9b0ff', '#ffd3cf', '#ffedcb', '#f1c3cf', '#232f86', '#fff4d6', '#39408a', '#39408a', '#ffece4', 0, 0],
  day: ['#86adff', '#cfdcff', '#ffe7d8', '#c3cffa', '#232f86', '#fffaf0', '#39408a', '#39408a', '#ffffff', 0, 0],
  dusk: ['#232a86', '#a8427f', '#ffa25e', '#b9568a', '#3b1d63', '#ffe6ad', '#4a2a6b', '#ffd88c', '#d97796', 34, 0],
  night: ['#100f1d', '#1d1a3c', '#463a78', '#2a2f78', '#0b1040', '#f1efff', '#171b52', '#ffcf7a', '#2b3274', 58, 1]
};
const keys = [[0, 'night'], [4.6, 'night'], [6, 'dawn'], [7.2, 'dawn'], [8.6, 'day'], [16.2, 'day'], [17.8, 'dusk'], [18.7, 'dusk'], [20, 'night'], [24, 'night']];
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const lum = c => c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const ratio = (a, b) => { const x = lum(a) + .05, y = lum(b) + .05; return x > y ? x / y : y / x; };
const NAVY = rgb('#171d4d'), WHITE = [255, 255, 255];
const ink = sky => ratio(NAVY, sky) > ratio(WHITE, sky) ? NAVY : WHITE; // whichever reads better on this sky

/* The two looks an hour falls between, and how far along it is. */
function between(h) {
  const i = keys.findIndex((k, n) => h < keys[n + 1][0]), [h0, a] = keys[i], [h1, b] = keys[i + 1];
  return [a, b, a === b ? 0 : Math.round((h - h0) / (h1 - h0) * 40) / 40];
}
const blend = (a, b, n, t) => rgb(looks[a][n]).map((v, m) => Math.round(mix(v, rgb(looks[b][n])[m], t)));

/* Step past the few minutes of sunrise and sunset when neither ink is readable on the sky (WCAG 4.5:1). */
const clear = ([a, b]) => ink(a) === ink(b) && ratio(ink(a), a) >= 4.6 && ratio(ink(b), b) >= 4.6;
export function readable(h) {
  const skies = h => { const [a, b, t] = between(h); return [blend(a, b, 0, t), blend(a, b, 1, t)]; };
  for (let n = 0; n < 40 && !clear(skies(h)); n++) h = (h + .05) % 24;
  return h;
}

/* The CSS variables for an hour. `id` stays the same while nothing needs repainting. */
export function lightAt(h) {
  const [a, b, t] = between(h), colours = names.map((k, n) => blend(a, b, n, t)), text = ink(colours[1]);
  const vars = Object.fromEntries(names.map((k, n) => [k, `rgb(${colours[n]})`]));
  const A = looks[a], B = looks[b];
  return { id: a + b + t, vars: { ...vars, d: mix(A[9], B[9], t) + '%', star: mix(A[10], B[10], t), nav: `rgb(${ink(colours[0])})`, hi: `rgb(${text})`, btn: text === NAVY ? '#fff' : '#171d4d' } };
}
