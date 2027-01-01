import { facts } from './text.mjs';

/* A product as a card: its picture on top, its facts under the sentence. */
export const product = p => ({
  art: `<svg class="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p.art}</svg>`,
  kind: p.stage, title: p.title, text: p.text, html: facts(p.facts)
});
