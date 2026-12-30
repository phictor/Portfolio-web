/* The frame every page shares: head, top bar, scene, content, footer. */
import { site, menu, profiles } from '../content/site.mjs';
import { columns } from '../content/columns.mjs';
import { links } from './text.mjs';

const shown = menu.filter(([, url]) => url !== 'columns.html' || columns.length);

const head = p => `<head>
<meta charset="utf-8">
<title>${p.home ? site.name : `${p.title} | ${site.name}`}</title>
${p.search ? `<meta name="claude:search" content="${p.search}">\n` : ''}<meta name="description" content="${p.description}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta property="og:title" content="${p.home ? '' : `${p.title} | `}${site.name}${p.beforePhD ? '' : ', PhD'}">
<meta property="og:description" content="${p.share || p.description}">
<link rel="icon" href="${site.icon}">
<link rel="preload" href="fonts/rethink-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
${p.scripts.map(s => `<link rel="modulepreload" href="${s}">`).join('\n')}
${p.home ? `<script type="application/ld+json">${JSON.stringify(site.person)}</script>\n` : ''}</head>`;

const topBar = p => `<a class="skip" href="#content">Skip to content</a>
<header class="bar"><div class="pad">
<a class="home" href="index.html">${site.name}</a>
<button type="button" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${shown.map(([text, url]) => `<a href="${url}"${url === (p.part || p.file) ? ' aria-current="page"' : ''}>${text}</a>`).join('')}</nav>
</div></header>`;

export const clock = '<button type="button" id="clock" title="Change the light">Ibadan</button>';

/* Every page but home: the picture fills the screen and stays while the content passes over it. */
const picturePage = p => `<div class="hero mini" id="top">
<div class="view"><div class="scene" id="scene" data-scene="${p.scene}" aria-hidden="true"></div>${clock}</div>
<div class="title${p.long ? ' long' : ''} pad"><h1>${p.title}</h1>${p.lead ? `<p class="lead">${p.lead}</p>` : ''}</div>
<div class="${p.tone ? p.tone + ' ' : ''}band pad" id="content">
${p.content}
</div>
</div>`;

const footer = p => `<footer id="contact">
<div class="in pad"><h2>Let’s work on something together</h2>
<p class="lead">Write to me about research collaboration, supervision, training or a product idea.</p>
<a class="mail" href="mailto:${site.email}">${site.email}</a>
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
