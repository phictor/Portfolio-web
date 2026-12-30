/* Files for search engines and feed readers: sitemap.xml, robots.txt and feed.xml (the 20 newest columns). */
import { site, column } from '../content/site.mjs';
import { columns } from '../content/columns.mjs';

const XML = '<?xml version="1.0" encoding="UTF-8"?>\n';
const dates = new Map(columns.map(c => [c.file, c.iso]));

export const discovery = pages => ({
  'sitemap.xml': `${XML}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.sort().map(f => `<url><loc>${site.url}/${f === 'index.html' ? '' : f}</loc>${dates.has(f) ? `<lastmod>${dates.get(f)}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`,
  'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
  'feed.xml': `${XML}<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${column.name}</title>
<link>${site.url}/columns.html</link>
<description>${column.about} By ${site.name}.</description>
<language>en-gb</language>
<atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
${columns.slice(0, 20).map(c => `<item><title>${c.title}</title><link>${site.url}/${c.file}</link><guid>${site.url}/${c.file}</guid><pubDate>${new Date(c.time).toUTCString()}</pubDate>${c.topic ? `<category>${c.topic}</category>` : ''}<description>${c.summary}</description></item>`).join('\n')}
</channel></rss>
`
});
