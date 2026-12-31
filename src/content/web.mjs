/* The web of my work on the home page. Points: [id, name, page, kind, across, down, across on a phone, down on a phone].
   kind: 'me' for the middle, 'theme' for the main ones, '' for the rest. across and down run from -1 to 1. */
export const points = [
  ['me', 'Emmanuel Adediran', 'career.html', 'me', 0, 0, 0, 0],
  ['ai', 'AI-augmented engineering', 'research.html', 'theme', -.4, -.5, -.35, -.74],
  ['tr', 'Trustworthy AI', 'research.html', 'theme', .45, -.33, .55, -.5],
  ['em', 'Empirical studies', 'research.html', 'theme', .62, .17, .6, .2],
  ['ns', 'Neuro-symbolic reasoning', 'research.html', 'theme', .3, .52, .3, .6],
  ['te', 'Teaching', 'teaching.html', 'theme', -.5, .34, -.4, .4],
  ['co', 'Columns', 'columns.html', 'theme', -.5, .86, -.7, 1],
  ['bp', 'BugsplorerPy', 'research.html', '', -.85, -.88, -1, -1],
  ['pv', 'Provenir', 'products.html', '', .02, -.88, 0, -1],
  ['am', 'AssuranceMesh', 'research.html', '', .9, -.75, 1, -1],
  ['ot', 'ORACLETRUST-SE', 'research.html', '', .98, -.1, .85, -.25],
  ['cg', 'CoherencyGuard', 'research.html', '', .98, .45, .9, .41],
  ['kg', 'Bytechain-KG', 'research.html', '', .02, .98, .35, 1],
  ['bb', 'BytechainBench', 'research.html', '', .75, .84, .7, .8],
  ['lb', 'Lab exercises', 'teaching.html', '', -1, .6, -.95, .8],
  ['su', 'Supervision', 'teaching.html#research-supervision', '', -1, .06, -.95, .2],
  ['ct', 'CTIARD', 'service.html', '', -.52, -.1, -.9, -.25]
];

/* Which points are joined. */
export const joins = 'me-ai me-tr me-em me-ns me-te me-co me-ct ai-bp ai-pv tr-am tr-pv em-ot em-cg ns-kg ns-bb kg-bb te-lb te-su'.split(' ').map(j => j.split('-'));

const known = new Set(points.map(p => p[0])), lost = joins.flat().find(id => !known.has(id));
if (lost) throw new Error(`src/content/web.mjs joins "${lost}", and there is no such point`);
