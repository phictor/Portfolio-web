/* Checks the built files: links, addresses, repeated ids, stray files and the security settings. Run: node tests/files.mjs */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';

const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8');
const pages = readdirSync(root).filter(f => f.endsWith('.html')), faults = [];
const ids = Object.fromEntries(pages.map(f => [f, [...read(f).matchAll(/\sid="([^"]+)"/g)].map(m => m[1])]));
const policy = JSON.parse(read('vercel.json')).headers[0].headers.find(h => h.key === 'Content-Security-Policy').value;

for (const f of pages) {
  const html = read(f), here = ids[f];
  if (new Set(here).size !== here.length) faults.push(`${f}: an id is used twice`);
  if ((html.match(/<h1[ >]/g) || []).length !== 1) faults.push(`${f}: needs exactly one main heading`);
  if (!/<meta name="description" content="[^"]+/.test(html)) faults.push(`${f}: no description`);
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const [file, part] = url.split('#');
    if (file && !existsSync(new URL(file, root))) faults.push(`${f}: ${url} doesn't exist`);
    else if (part && !ids[file || f]?.includes(part)) faults.push(`${f}: nothing at ${url}`);
  }
  for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    const hash = createHash('sha256').update(code).digest('base64');
    if (!policy.includes(hash)) faults.push(`${f}: the short script changed. Put 'sha256-${hash}' in vercel.json`);
  }
}

const known = ['.github', '.gitignore', 'README.md', 'build.mjs', 'downloads', 'favicon.ico', 'feed.xml', 'fonts', 'images', 'js', 'robots.txt', 'sitemap.xml', 'src', 'style.css', 'tests', 'vercel.json'];
for (const f of new Set(execSync('git ls-files', { cwd: root, encoding: 'utf8' }).trim().split('\n').map(f => f.split('/')[0]))) if (!known.includes(f) && !f.endsWith('.html')) faults.push(`${f} doesn't belong in the project`);

if (faults.length) { console.error([...new Set(faults)].join('\n')); process.exit(1); }
console.log(`${pages.length} pages checked, no faults.`);
