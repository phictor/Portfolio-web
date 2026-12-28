/* Small helpers for the page, and one shared scroll loop for every hook that moves something. */
export const $ = id => document.getElementById(id);
export const root = document.documentElement;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;

/* False for visitors who ask their device to reduce motion. */
export const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;

const tasks = [];
let queued = false;
const run = () => { queued = false; tasks.forEach(t => t()); };
export const redraw = () => { if (motion && !queued) { queued = true; requestAnimationFrame(run); } };

/* Runs `task` now and again on every scroll or resize, at most once per frame. */
export function onScroll(task) {
  if (!motion) return;
  if (!tasks.length) { addEventListener('scroll', redraw, { passive: true }); addEventListener('resize', redraw); }
  tasks.push(task);
  task();
}
