import { doc } from '../components/doc.mjs';
import { cards } from '../components/cards.mjs';
import { mail } from '../components/mail.mjs';
import { facts, links, list } from '../components/text.mjs';
import { courseList } from '../components/courses.mjs';
import { courseGroups, courseCount, supervision } from '../content/courses.mjs';

/* What a first-time visitor needs, in one look. */
const glance = facts([
  ['University teaching since', '2021'],
  ['Levels taught', 'Undergraduate and postgraduate'],
  ['Students supervised', '65+'],
  ['Free to download', 'Three laboratory exercises']
], 'glance');

const labs = [
  { kind: 'Laboratory 1', title: 'Find the faulty line', text: 'Show a fault with a test before repairing it.' },
  { kind: 'Laboratory 2', title: 'Does the split change the answer?', text: 'Compare a random split with a split by time, and explain why a fault predictor scores differently.' },
  { kind: 'Laboratory 3', title: 'Make a result repeatable', text: 'Remove every source of chance, then have a classmate reproduce the number from a one-page README.' }
];

const top = `<div class="lab">${glance}
<p><strong>Teaching interests:</strong> artificial intelligence, software architecture, programming languages, computational methods, mobile application development and empirical software engineering.</p>
<h2>Try a laboratory exercise</h2>
${cards(labs, '', 3)}
<p>All three come as one printable sheet with a marking guide, and a Python starter file that needs nothing installed.</p>
<p class="actions">${links([['Download the lab sheet (PDF)', 'downloads/software-engineering-labs.pdf'], ['Download the starter code (Python)', 'downloads/labs.py']], ' ', 'go')}</p></div>
`;

const sections = [
  [
    'Research supervision',
    'I’ve supervised more than 50 undergraduate students, and seen more than 15 postgraduate students through to graduation.',
    'I supervise undergraduate, master’s and doctoral research, from research methods and experimental evaluation to implementation and thesis writing. Areas I supervise:',
    { html: list(supervision.map(a => `<li>${a}</li>`), 'ticks') },
    { html: `<p>${mail({ text: 'Ask about supervision', subject: 'Research supervision', cls: 'go' })}</p>` }
  ],
  [
    'Courses',
    'My teaching at Lead City University spans programmes in computer science, software engineering, information technology, information systems and applied computing.',
    { html: `<details class="catalogue"><summary>See all ${courseCount} course codes</summary>${courseList(courseGroups)}</details>` }
  ],
  [
    'Teaching philosophy',
    'Software engineering is learned by building something, watching it fail and finding out why. So practical work comes early, and an answer counts when the evidence for it is there: a test, a measurement, or steps that a classmate can follow to the same result.',
    'AI tools make this matter more. Students need to be able to check code they didn’t write.'
  ],
  [
    'Curriculum development',
    { html: facts([
      ['Course design', 'Coursework, examinations, laboratory activities and marking rubrics.'],
      ['Accreditation', 'Key member of the department’s 2022 accreditation exercise.'],
      ['Postgraduate', 'PGD Coordinator since 2026 for Computer Science, Software Engineering, Cybersecurity and Information Technology.'],
      ['Textbook', 'I’m writing a computing textbook for students across eight faculties.']
    ], 'duties') }
  ]
];

export default {
  title: 'Teaching and supervision',
  description: 'Undergraduate and postgraduate courses, laboratory exercises, downloadable materials, research supervision, curriculum work and teaching philosophy in software engineering and AI.',
  lead: 'I want students to build software, test it, and show that someone else can repeat the result.',
  scene: 'campus',
  content: doc(sections, top)
};
