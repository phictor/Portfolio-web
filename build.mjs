/* Writes the pages and style.css from src/. Run: node build.mjs
   With --check it writes nothing and fails if a page is out of date. */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { layout } from './src/components/layout.mjs';

const at = path => new URL(path, import.meta.url), check = process.argv.includes('--check');
const scripts = ['services', 'hooks'].flatMap(dir => readdirSync(at(`js/${dir}/`)).sort().map(f => `js/${dir}/${f}`));

/* Order matters: shared rules first, then the frame, then the parts of each page. */
const styles = ['base', 'scene', 'hero', 'layout', 'text', 'home', 'research', 'publications', 'products', 'growth', 'career', 'doc'];
const missed = readdirSync(at('src/css/')).map(f => f.replace('.css', '')).filter(f => !styles.includes(f));
if (missed.length) throw new Error('Add to the styles list in build.mjs: ' + missed.join(', '));

const files = { 'style.css': '/* Built from src/css. Edit there, then run: node build.mjs */\n' + styles.map(s => readFileSync(at(`src/css/${s}.css`), 'utf8')).join('\n') };
for (const f of readdirSync(at('src/pages/'))) {
  const file = f.replace('.mjs', '.html'), { default: page } = await import(at(`src/pages/${f}`));
  files[file] = layout({ ...page, file, scripts });
}

const stale = Object.keys(files).filter(f => !existsSync(at(f)) || readFileSync(at(f), 'utf8') !== files[f]);
if (check) {
  if (stale.length) { console.error('Out of date: ' + stale.join(', ') + '. Run: node build.mjs'); process.exit(1); }
  console.log('All pages are up to date.');
} else {
  stale.forEach(f => writeFileSync(at(f), files[f]));
  console.log(stale.length ? 'Written: ' + stale.join(', ') : 'Nothing to change.');
}
