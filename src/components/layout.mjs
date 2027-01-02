/* The frame every page shares: head, top bar, scene, content, footer. */
import { site, column, menu, profiles } from '../content/site.mjs';
import { columns } from '../content/columns.mjs';
import { links } from './text.mjs';
import { mail } from './mail.mjs';

const shown = menu.filter(([, url]) => url !== 'columns.html' || columns.length);

const address = p => p.home ? `${site.url}/` : `${site.url}/${p.file}`;

/* Sets the look before the page is drawn, so it never flashes. The rest is in js/services/theme.js. Ibadan is an hour ahead of UTC all year. */
const look = `<script>{let l;try{l=localStorage.getItem('look')}catch{}const h=(new Date().getUTCHours()+1)%24;document.documentElement.dataset.theme=l==='dark'||l==='light'?l:h>=19||h<6?'dark':'light'}</script>`;

/* What search engines read about a page: who I am on the home page, and the author of a column. */
const me = { '@type': 'Person', '@id': site.person['@id'], name: site.name, url: `${site.url}/` };
const facts = p => p.home
  ? { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': `${site.url}/#site`, name: site.name, url: `${site.url}/`, inLanguage: 'en-GB', publisher: { '@id': me['@id'] } },
    { '@type': 'ProfilePage', url: `${site.url}/`, name: site.homeTitle, isPartOf: { '@id': `${site.url}/#site` }, mainEntity: { '@id': me['@id'] } },
    site.person
  ] }
  : p.published && { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.description, inLanguage: 'en-GB', mainEntityOfPage: address(p), image: `${site.url}/images/${p.beforePhD ? 'share-before-phd' : 'share'}.png`, author: me, publisher: me };
const structured = p => facts(p) ? `<script type="application/ld+json">${JSON.stringify(facts(p)).replace(/</g, '\\u003c')}</script>\n` : '';

const head = p => `<head>
<meta charset="utf-8">
${look}
<title>${p.home ? site.homeTitle : `${p.title} | ${site.name}`}</title>
${p.search ? `<meta name="claude:search" content="${p.search}">\n` : ''}<meta name="description" content="${p.description}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta property="og:title" content="${p.home ? '' : `${p.title} | `}${site.name}${p.beforePhD ? '' : ', PhD'}">
<meta property="og:description" content="${p.share || p.description}">
<meta property="og:type" content="${p.published ? 'article' : 'website'}">
<meta property="og:url" content="${address(p)}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="en_GB">
<meta property="og:image" content="${site.url}/images/${p.beforePhD ? 'share-before-phd' : 'share'}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Illustration of Ibadan: terracotta roofs over the hills, with Mapo Hall and Cocoa House">
<meta name="twitter:card" content="summary_large_image">
${p.published ? `<meta property="article:published_time" content="${p.published}">\n` : ''}<link rel="canonical" href="${address(p)}">
<link rel="icon" href="favicon.ico" sizes="32x32">
<link rel="icon" href="${site.icon}" type="image/svg+xml">
<link rel="apple-touch-icon" href="images/touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="${column.name}" href="feed.xml">
<link rel="preload" href="fonts/rethink-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
${p.scripts.map(s => `<link rel="modulepreload" href="${s}">`).join('\n')}
${structured(p)}</head>`;

const topBar = p => `<a class="skip" href="#content">Skip to content</a>
<header class="bar"><div class="pad">
<a class="home" href="index.html">${site.name}</a>
<button type="button" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${shown.map(([text, url]) => `<a href="${url}"${url === (p.part || p.file) ? ' aria-current="page"' : ''}>${text}</a>`).join('')}</nav>
<button type="button" id="look" aria-label="Change the look"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="moon" d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/><path class="sun" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
</div></header>`;

/* The clock, and the button that stops the small movements in the picture. Without motion the second one stays hidden. */
export const clock = '<div class="sky"><button type="button" id="clock" title="Change the light">Ibadan</button><button type="button" id="still" aria-label="Pause the moving picture" hidden><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="stop" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/><path class="go" d="M8 5v14l11-7z"/></svg></button></div>';

/* Every page but home: like home, it opens on the whole picture, holds there while the light changes, then the content passes over it. */
const picturePage = p => `<div class="hero mini" id="top">
<div class="view"><div class="scene" id="scene" data-scene="${p.scene}" aria-hidden="true"></div>${clock}</div>
<div class="open${p.long || p.read ? ' read' : ''}"><div class="title${p.long ? ' long' : ''} pad"><h1>${p.title}</h1>${p.lead ? `<p class="lead">${p.lead}</p>` : ''}</div></div>
<a class="edge" href="#content" aria-label="Go to the content"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg></a>
<div class="band pad" id="content">
${p.content}
</div>
</div>`;

const footer = p => `<footer id="contact">
<div class="in pad"><h2>Let’s work on something together</h2>
<p class="lead">Write to me about research collaboration, supervision, a talk or a product idea. <a href="contact.html">What to put in your message</a></p>
${mail({ cls: 'mail' })}
<button type="button" class="btn" id="copy" aria-live="polite">Copy address</button>
<div class="links">${links([...profiles, ['Back to top', '#top']], '')}</div>
<p class="legal">${site.legal.map(t => `<span>${t}</span>`).join(' ')} <a href="privacy.html">Privacy, terms and accessibility</a></p></div>${p.home ? '\n<div class="roofs" id="roofs"></div>' : ''}
</footer>`;

export const layout = p => `<!DOCTYPE html>
<!-- Built from src/pages. Edit there, then run: node build.mjs -->
<html lang="en-GB">
${head(p)}
<body>
${topBar(p)}
<main>
${p.home ? p.content : picturePage(p)}
</main>
${footer(p)}
<script type="module" src="js/site.js"></script>
</body>
</html>
`;
