import { doc } from '../components/doc.mjs';
import { facts, links } from '../components/text.mjs';

const sections = [
  [
    'Teaching philosophy',
    'Software engineering is learned by building something, watching it fail and finding out why. So practical work comes early, and an answer counts when the evidence for it is there: a test, a measurement, or steps that a classmate can follow to the same result.',
    'AI tools make this matter more. Students need to be able to check code they didn’t write.'
  ],
  [
    'Courses taught',
    { html: facts([
      ['COS 101', 'Introduction to Computing Sciences, taught jointly'],
      ['LCU-CSC 109', 'Introduction to Web Computing'],
      ['COS 201', 'Computer Programming I (Java)']
    ], 'duties') },
    'These are selected undergraduate courses from the 2024/2025 session. Across undergraduate and postgraduate study, my subjects are software engineering, machine learning, algorithms, computer systems, computational methods and mobile development.'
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
    'Research supervision',
    'I supervise doctoral and master’s candidates in research methods, experimental evaluation, implementation and thesis writing. Areas I supervise:',
    { html: `<ul class="ticks"><li>Software fault prediction and program analysis</li><li>Verification of AI-written code</li><li>Trustworthy AI and responsible machine learning</li><li>Benchmark design and the evaluation of AI models</li><li>Software testing, architecture and reproducibility</li></ul>` }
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
  description: 'Courses, laboratory exercises, downloadable materials, research supervision, curriculum work and teaching philosophy in software engineering and AI.',
  lead: 'I want students to build software, test it, and show that someone else can repeat the result.',
  scene: 'campus',
  tone: 'blush',
  content: doc(sections)
};
