/* Writes the pages, style.css, sitemap.xml, robots.txt and feed.xml from src/. Run: node build.mjs
   With --check it writes nothing and fails if a page is out of date. */
import { readFileSync, writeFileSync, readdirSync, existsSync, unlinkSync } from 'node:fs';
import { layout } from './src/components/layout.mjs';
import { discovery } from './src/services/discovery.mjs';

const at = path => new URL(path, import.meta.url), check = process.argv.includes('--check');
const scripts = ['services', 'hooks'].flatMap(dir => readdirSync(at(`js/${dir}/`)).sort().map(f => `js/${dir}/${f}`));

/* Order matters: shared rules first, then the frame, then the parts of each page. */
const styles = ['base', 'scene', 'hero', 'layout', 'text', 'cards', 'home', 'web', 'research', 'diagrams', 'publications', 'products', 'growth', 'career', 'doc', 'courses', 'columns', 'wide'];
const missed = readdirSync(at('src/css/')).map(f => f.replace('.css', '')).filter(f => !styles.includes(f));
if (missed.length) throw new Error('Add to the styles list in build.mjs: ' + missed.join(', '));

const files = { 'style.css': '/* Built from src/css. Edit there, then run: node build.mjs */\n' + styles.map(s => readFileSync(at(`src/css/${s}.css`), 'utf8')).join('\n') };
for (const f of readdirSync(at('src/pages/'))) {
  const { default: made } = await import(at(`src/pages/${f}`)); // one page, or a list of them
  for (const page of [made].flat()) { const file = page.file || f.replace('.mjs', '.html'); files[file] = layout({ ...page, file, scripts }); }
}
Object.assign(files, discovery(Object.keys(files).filter(f => f.endsWith('.html'))));
const gone = readdirSync(at('./')).filter(f => /^columns?(-.*)?\.html$/.test(f) && !files[f]); // columns taken down

const stale = Object.keys(files).filter(f => !existsSync(at(f)) || readFileSync(at(f), 'utf8') !== files[f]);
if (check) {
  if (stale.length + gone.length) { console.error('Out of date: ' + [...stale, ...gone].join(', ') + '. Run: node build.mjs'); process.exit(1); }
  console.log('All pages are up to date.');
} else {
  stale.forEach(f => writeFileSync(at(f), files[f]));
  gone.forEach(f => unlinkSync(at(f)));
  console.log([stale.length && 'Written: ' + stale.join(', '), gone.length && 'Removed: ' + gone.join(', ')].filter(Boolean).join('\n') || 'Nothing to change.');
}
