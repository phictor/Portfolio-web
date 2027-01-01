import { cards, block, stack } from '../components/cards.mjs';
import { mail } from '../components/mail.mjs';
import { links, list } from '../components/text.mjs';
import { courseList } from '../components/courses.mjs';
import { courseGroups, courseCount, supervision } from '../content/courses.mjs';

/* What a first-time visitor needs, in one look. */
const glance = [
  { kind: 'University teaching', title: '2021', text: 'The year I began' },
  { kind: 'Levels taught', title: '2', text: 'Undergraduate and postgraduate' },
  { kind: 'Students supervised', title: '65+', text: '50+ undergraduate, 15+ postgraduate' },
  { kind: 'Courses taught', title: `${courseCount}`, text: 'Listed below by subject' }
];

const labs = [
  { kind: 'Laboratory 1', title: 'Find the faulty line', text: 'Show a fault with a test before repairing it.' },
  { kind: 'Laboratory 2', title: 'Does the split change the answer?', text: 'Compare a random split with a split by time, and explain why a fault predictor scores differently.' },
  { kind: 'Laboratory 3', title: 'Make a result repeatable', text: 'Remove every source of chance, then have a classmate reproduce the number from a one-page README.' }
];

const approach = [
  {
    id: 'research-supervision', title: 'Research supervision',
    text: [
      'I’ve supervised more than 50 undergraduate students, and seen more than 15 postgraduate students through to graduation.',
      'I supervise undergraduate, master’s and doctoral research, from research methods to thesis writing, in these areas:'
    ],
    html: list(supervision.map(a => `<li>${a}</li>`), 'ticks'),
    links: [mail({ text: 'Ask about supervision', subject: 'Research supervision' })]
  },
  {
    title: 'Teaching philosophy',
    text: [
      'Software engineering is learned by building something, watching it fail and finding out why. So practical work comes early, and an answer counts when the evidence for it is there: a test, a measurement, or steps that a classmate can follow to the same result.',
      'AI tools make this matter more. Students need to be able to check code they didn’t write.'
    ]
  }
];

const curriculum = [
  { title: 'Course design', text: 'Coursework, examinations, laboratory activities and marking rubrics.' },
  { title: 'Accreditation', text: 'Key member of the department’s 2022 accreditation exercise.' },
  { title: 'Postgraduate', text: 'PGD Coordinator since 2026 for Computer Science, Software Engineering, Cybersecurity and Information Technology.' },
  { title: 'Textbook', text: 'I’m writing a computing textbook for students across eight faculties.' }
];

export default {
  title: 'Teaching and supervision',
  description: 'Undergraduate and postgraduate courses, laboratory exercises, downloadable materials, research supervision, curriculum work and teaching philosophy in software engineering and AI.',
  lead: 'I want students to build software, test it, and show that someone else can repeat the result.',
  scene: 'campus',
  content: stack(
    block('At a glance', cards(glance, 'four'), '<p><strong>Teaching interests:</strong> artificial intelligence, software architecture, programming languages, computational methods, mobile application development and empirical software engineering.</p>'),
    block('Try a laboratory exercise', cards(labs),
      '<p>All three come as one printable sheet with a marking guide, and a Python starter file that needs nothing installed.</p>',
      `<p class="actions">${links([['Download the lab sheet (PDF)', 'downloads/software-engineering-labs.pdf'], ['Download the starter code (Python)', 'downloads/labs.py']], ' ', 'go')}</p>`),
    block('How I teach and supervise', cards(approach, 'two')),
    block('Courses', `<p>My teaching at Lead City University spans programmes in computer science, software engineering, information technology, information systems and applied computing.</p>
<details class="catalogue"><summary>See all ${courseCount} course codes</summary>${courseList(courseGroups)}</details>`),
    block('Curriculum development', cards(curriculum, 'two'))
  )
};
