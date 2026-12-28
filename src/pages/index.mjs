import { clock } from '../components/layout.mjs';
import { link } from '../components/text.mjs';
import { papers } from '../content/papers.mjs';
import { courseCount } from '../content/courses.mjs';
import { column } from '../content/site.mjs';
import { columns } from '../content/columns.mjs';

const years = papers.map(p => p.year);

/* One link for each page: [address, title, text]. */
const doors = [
  ['research.html', 'Research', 'BugsplorerPy achieved 80.1% defect recall within the highest-risk 20% of code lines in a time-based evaluation.'],
  ['publications.html', 'Publications', `${papers.length} scholarly outputs across journal articles, conference papers, preprints and research publications, ${Math.min(...years)}–${Math.max(...years)}.`],
  ['products.html', 'Products and companies', 'Provenir, AI agents for documents, AgriSense, EA Hub and Bytechain.'],
  ['teaching.html', 'Teaching and supervision', `${courseCount} undergraduate and postgraduate course codes across computing, with sample laboratory exercises.`],
  ['service.html', 'Leadership and service', 'Convener of CTIARD, journal founder and faculty service.'],
  ['career.html', 'Education and career', 'PhD in Software Engineering, 2025. Lecturer since 2021.'],
  ...(columns.length ? [['columns.html', column.name, `Latest column: ${columns[0].title}`]] : [])
];

export default {
  home: true,
  description: 'Emmanuel Adediran, PhD, is a software engineering researcher, lecturer and technology entrepreneur in Ibadan, Nigeria, working on the reliability of AI-assisted software engineering.',
  share: 'Software Engineering Researcher, Lecturer and Technology Entrepreneur in Ibadan, Nigeria.',
  search: 'Personal portfolio website of a software engineering researcher, lecturer and technology entrepreneur in Ibadan, Nigeria. Shows research themes with results and limits, teaching, a filterable publications list, products, service, a career timeline and contact details, under an illustrated skyline lit by the hour in Ibadan.',
  content: `<div class="film">
<div class="hero" id="top">
<div class="title pad">
<h1><span>Emmanuel</span> <span>Adediran, <small>PhD</small></span></h1>
<p class="who">Software Engineering Researcher · Lecturer · Technology Entrepreneur</p>
<p class="lead">I investigate the reliability of AI-assisted software engineering, with particular interests in software fault prediction, automated code verification, trustworthy AI and the evaluation of intelligent systems.</p>
<div class="acts">${link('See the research', 'research.html', 'btn main')}${link('Get in touch', '#contact', 'btn alt')}${clock}</div>
</div>
<div class="scene" id="scene" role="img" aria-label="Illustration of Ibadan: terracotta roofs over the hills, with Mapo Hall and Cocoa House"></div>
</div>
</div>
<nav class="doors pad" id="content" aria-label="Sections">
${doors.map(([url, title, text]) => `<a href="${url}"><strong>${title}</strong><span>${text}</span></a>`).join('\n')}
</nav>`
};
