/* Anime.js, fetched once the page has finished loading. It never loads for visitors who ask for less motion. */
import { motion } from './page.js';

const loaded = new Promise(go => document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }));
let library;
export const withAnime = use => { if (motion) (library ??= loaded.then(() => import('../vendor/anime.js'))).then(({ animate }) => use(animate), () => {}); };
