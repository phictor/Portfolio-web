import { clock } from '../components/layout.mjs';
import { cards } from '../components/cards.mjs';
import { link } from '../components/text.mjs';
import { points, joins } from '../content/web.mjs';
import { papers } from '../content/papers.mjs';
import { courseCount } from '../content/courses.mjs';
import { column } from '../content/site.mjs';
import { columns } from '../content/columns.mjs';

const years = papers.map(p => p.year);

/* The three main ways in. */
const paths = [
  {
    kind: 'For researchers', title: link('Papers, data and results', 'research.html'),
    text: 'BugsplorerPy found 80.1% of faulty lines in the riskiest 20% of the code, in a time-based evaluation. Each project comes with its limits.',
    links: [link('See the research', 'research.html'), link(`Browse ${papers.length} papers and reports, ${Math.min(...years)}–${Math.max(...years)}`, 'publications.html')]
  },
  {
    kind: 'For students', title: link('Supervision and teaching', 'teaching.html'),
    text: `Research supervision from undergraduate to doctoral level, three laboratory exercises to download, and ${courseCount} course codes across computing.`,
    links: [link('See what I supervise', 'teaching.html#research-supervision'), link('Get the lab exercises', 'teaching.html')]
  },
  {
    kind: 'For organisations and software teams', title: link('Products, talks and collaboration', 'products.html'),
    text: 'Provenir scores how far an AI-assisted software change can be trusted. Bytechain is where I turn research on code and AI into software. Both are still being built.',
    links: [link('See the products', 'products.html'), link('Invite me to speak, or work with me', 'contact.html')]
  }
];

/* The rest: [address, title, text]. */
const doors = [
  ...(columns.length ? [['columns.html', column.name, `Latest column: ${columns[0].title}`]] : []),
  ['service.html', 'Leadership and service', 'Director of CTIARD, Editor-in-Chief of JTIARD, and faculty service.'],
  ['career.html', 'Education and career', 'PhD in Software Engineering, 2025. Lecturer since 2021.']
];

export default {
  home: true,
  description: 'Dr Emmanuel Adediran directs the Centre for Technology, Innovation and Advanced Research Development (CTIARD) at Lead City University, Ibadan. Research, teaching and columns.',
  share: 'Director of CTIARD, Software Engineering Researcher, Lecturer and Technology Entrepreneur in Ibadan, Nigeria.',
  search: 'Personal portfolio website of a software engineering researcher, lecturer and technology entrepreneur in Ibadan, Nigeria. Shows research themes with results and limits, teaching, a filterable publications list, products, service, a career timeline and contact details, under an illustrated skyline lit by the hour in Ibadan.',
  content: `<div class="film">
<div class="hero" id="top">
<div class="title pad">
<h1><span>Emmanuel</span> <span>Adediran, <small>PhD</small></span></h1>
<p class="who">Director, CTIARD · Software Engineering Researcher · Lecturer · Technology Entrepreneur</p>
<p class="lead">I investigate the reliability of AI-assisted software engineering, with particular interests in software fault prediction, automated code verification, trustworthy AI and the evaluation of intelligent systems.</p>
<div class="acts">${link('See the research', 'research.html', 'btn main')}${link('Work with me', 'contact.html', 'btn alt')}${clock}</div>
</div>
<div class="scene" id="scene" role="img" aria-label="Illustration of Ibadan: terracotta roofs over the hills, with Mapo Hall and Cocoa House"></div>
</div>
</div>
<section class="paths pad" id="content"><h2>What brings you here?</h2>
${cards(paths, '', 3)}</section>
<section class="explore pad" aria-hidden="true" hidden><h2>Explore my work</h2>
<p class="hint">Drag a point, or choose one to open its page.</p>
<div class="web" id="web"></div>
<script type="application/json" id="web-data">${JSON.stringify({ points, joins })}</script></section>
<nav class="doors pad" aria-label="More">
${doors.map(([url, title, text]) => `<a href="${url}"><strong>${title}</strong><span>${text}</span></a>`).join('\n')}
</nav>`
};
