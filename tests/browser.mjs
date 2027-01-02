/* Opens the pages in a real browser, with the site's security settings on. It checks accessibility in both looks,
   sideways scrolling on small and large screens, errors, the publication filter, the column search and the movement.
   Needs: npm install --no-save playwright axe-core. Run: node tests/browser.mjs */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';

const need = createRequire(import.meta.url), { chromium } = need('playwright');
const axe = readFileSync(process.env.AXE || need.resolve('axe-core/axe.min.js'), 'utf8');
const root = new URL('../', import.meta.url), { headers } = JSON.parse(readFileSync(new URL('vercel.json', root))).headers[0];
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', woff2: 'font/woff2', png: 'image/png', ico: 'image/x-icon' };
const server = createServer((q, a) => {
  const file = new URL('.' + q.url.split(/[?#]/)[0], root);
  if (!file.href.startsWith(root.href) || !existsSync(file) || file.href.endsWith('/')) { a.writeHead(404); return a.end(); }
  for (const h of headers) a.setHeader(h.key, h.value);
  a.setHeader('Content-Type', types[file.pathname.split('.').pop()] || 'application/octet-stream');
  a.end(readFileSync(file));
});
await new Promise(go => server.listen(0, go));
const site = `http://localhost:${server.address().port}/`, faults = [];
const column = readFileSync(new URL('columns.html', root), 'utf8').match(/href="(column-[^"]+)"/)[1];
const pages = ['index', 'research', 'teaching', 'publications', 'columns', 'products', 'service', 'career', 'contact', 'privacy'].map(f => f + '.html').concat(column);
const browser = await chromium.launch();

await Promise.all(['light', 'dark'].flatMap(look => [[360, 800], [1366, 768]].map(async ([width, height]) => {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' }), page = await context.newPage();
  await context.addInitScript(l => localStorage.setItem('look', l), look);
  await context.addInitScript({ content: axe });
  let file;
  const note = text => faults.push(`${file} (${width}px, ${look}): ${text}`);
  page.on('pageerror', e => note(e.message));
  page.on('console', m => m.type() === 'error' && note(m.text()));
  for (file of pages) {
    await page.goto(site + file);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) note('scrolls sideways');
    for (const v of await page.evaluate(() => axe.run().then(r => r.violations.map(x => `${x.help}: ${x.nodes[0].html.slice(0, 100)}`)))) note(v);
  }
})));

const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
await page.goto(site + 'publications.html');
await page.click('.tabs [value=all]');
const shown = await page.locator('.year li:visible').count(), total = await page.locator('.tabs [value=all]').innerText();
if (!total.endsWith(String(shown))) faults.push(`publications: "${total}" shows ${shown}`);
await page.goto(site + 'columns.html');
await page.fill('#find', 'relay');
await page.waitForTimeout(400);
if (!await page.locator('#found>li').count()) faults.push('columns: the search finds nothing');

/* Movement: every card arrives, the numbers end as written, the pause button works, and nothing loads for less motion. */
await page.goto(site + 'service.html');
await page.locator('#still').waitFor();
const end = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < end; y += 500) { await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(60); }
await page.waitForTimeout(2000);
if (await page.locator('.wait').count()) faults.push('service: some cards never arrive');
const numbers = (await page.locator('.grow dd').allInnerTexts()).join(' ');
if (numbers !== '300+ 1,850') faults.push(`service: the numbers end at ${numbers}`);
await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
const birds = () => page.evaluate(() => document.querySelector('.birds').style.transform);
const moves = async () => { const from = await birds(); await page.waitForTimeout(400); return from !== await birds(); };
if (!await moves()) faults.push('service: the picture does not move');
await page.click('#still');
if (await moves()) faults.push('service: the pause button does not stop the picture');
const calm = await browser.newPage({ reducedMotion: 'reduce' });
calm.on('request', r => r.url().includes('/vendor/') && faults.push('less motion: the animation library still loads'));
await calm.goto(site + 'index.html');
await calm.waitForTimeout(400);
if (await calm.locator('#still').isVisible()) faults.push('less motion: the pause button shows');

await browser.close();
server.close();
if (faults.length) { console.error([...new Set(faults)].join('\n')); process.exit(1); }
console.log(`${pages.length} pages opened in both looks on two screens, no faults.`);
