import { doc } from '../components/doc.mjs';
import { facts, links } from '../components/text.mjs';
import { courseList } from '../components/courses.mjs';
import { courseGroups, courseCount } from '../content/courses.mjs';

const sections = [
  [
    'Teaching portfolio',
    'My teaching at Lead City University spans undergraduate and postgraduate programmes in computer science, software engineering, information technology, information systems and applied computing. My teaching interests include artificial intelligence, software architecture, programming languages, computational methods, mobile application development and empirical software engineering.',
    'I integrate theoretical foundations with practical implementation, experimental evaluation and reproducible research. My academic responsibilities also include curriculum development, postgraduate supervision, laboratory instruction and assessment design.',
    { html: facts([
      ['University teaching since', '2021'],
      ['Course codes listed below', courseCount],
      ['Teaching levels', 'Undergraduate and postgraduate'],
      ['Research supervision', 'Undergraduate, master’s and doctoral']
    ], 'glance') }
  ],
  [
    'Courses',
    'Open a group to see its courses.',
    { html: courseList(courseGroups) }
  ],
  [
    'Teaching philosophy',
    'Software engineering is learned by building something, watching it fail and finding out why. So practical work comes early, and an answer counts when the evidence for it is there: a test, a measurement, or steps that a classmate can follow to the same result.',
    'AI tools make this matter more. Students need to be able to check code they didn’t write.'
  ],
  [
    'Sample laboratory exercises',
    { html: facts([
      ['Find the faulty line', 'Show a fault with a test before repairing it.'],
      ['Does the split change the answer?', 'Compare a random split with a split by time, and explain why a fault predictor scores differently.'],
      ['Make a result repeatable', 'Remove every source of chance, then have a classmate reproduce the number from a one-page README.']
    ], 'duties') }
  ],
  [
    'Teaching materials',
    'The three exercises come as a printable sheet with a marking guide, and a Python starter file that needs nothing installed.',
    { html: `<p class="actions">${links([['Download the lab sheet (PDF)', 'downloads/software-engineering-labs.pdf'], ['Download the starter code (Python)', 'downloads/labs.py']], ' ', 'go')}</p>` },
    'I’m also writing a computing textbook for students across eight faculties.'
  ],
  [
    'Curriculum development',
    { html: facts([
      ['Course design', 'Coursework, examinations, laboratory activities and marking rubrics.'],
      ['Accreditation', 'Key member of the department’s 2022 accreditation exercise.'],
      ['Postgraduate', 'PGD Coordinator since 2026 for Computer Science, Software Engineering, Cybersecurity and Information Technology.']
    ], 'duties') }
  ]
];

export default {
  title: 'Teaching and supervision',
  description: 'Undergraduate and postgraduate courses, laboratory exercises, downloadable materials, research supervision, curriculum work and teaching philosophy in software engineering and AI.',
  lead: 'I want students to build software, test it, and show that someone else can repeat the result.',
  scene: 'campus',
  tone: 'blush',
  content: doc(sections)
};
