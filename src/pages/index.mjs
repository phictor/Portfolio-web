import { clock } from '../components/layout.mjs';
import { cards, block } from '../components/cards.mjs';
import { link } from '../components/text.mjs';
import { points, joins } from '../content/web.mjs';
import { papers } from '../content/papers.mjs';

/* The three main ways in. The menu lists every page, so nothing here repeats it. */
const paths = [
  {
    kind: 'For researchers', title: link('Papers, data and results', 'research.html'),
    text: `BugsplorerPy, three other lines of research, and ${papers.length} papers and reports.`
  },
  {
    kind: 'For students', title: link('Supervision and teaching', 'teaching.html'),
    text: 'Research supervision up to doctoral level, and three laboratory exercises to download.'
  },
  {
    kind: 'For organisations and software teams', title: link('Products, talks and collaboration', 'products.html'),
    text: 'Software I’m building to check AI-assisted code, with talks and training on request.'
  }
];

export default {
  home: true,
  description: 'Dr Emmanuel Adediran is the Director of CTIARD at Lead City University, Ibadan, and Editor-in-Chief of JTIARD. Research interests include software engineering, robotics and EEG research.',
  share: 'Researcher, academic and technologist in software engineering, Ibadan, Nigeria.',
  search: 'Personal portfolio website of a software engineering researcher, academic and technology entrepreneur in Ibadan, Nigeria. Shows research themes with results and limits, teaching, a filterable publications list, products, service, a career timeline and contact details, under an illustrated skyline lit by the hour in Ibadan.',
  content: `<div class="film">
<div class="hero" id="top">
<div class="title pad">
<h1><span>Emmanuel</span> <span>Adediran, <small>PhD</small></span></h1>
<p class="who">Researcher · Academic · Technologist</p>
<p class="lead">I investigate the reliability of AI-assisted software engineering, with particular interests in software fault prediction, automated code verification, trustworthy AI and the evaluation of intelligent systems.</p>
<p class="proof"><span>80.1% of faulty lines found in the riskiest 20% of code</span> <span>65+ students supervised · Founder of JTIARD</span></p>
<div class="acts">${link('See the research', 'research.html', 'btn main')}${link('Work with me', 'contact.html', 'btn alt')}${clock}</div>
</div>
<div class="scene" id="scene" role="img" aria-label="Illustration of Ibadan: terracotta roofs over the hills, with Mapo Hall and Cocoa House"></div>
</div>
</div>
<div class="paths pad" id="content">${block('What brings you here?', cards(paths))}</div>
<section class="explore pad" aria-hidden="true" hidden><h2>Explore my work</h2>
<p class="hint">Drag a point, or choose one to open its page.</p>
<div class="web" id="web"></div>
<script type="application/json" id="web-data">${JSON.stringify({ points, joins })}</script></section>`
};
