import { facts } from '../components/text.mjs';
import { growth } from '../components/growth.mjs';

const exams = {
  title: 'Running exams for a department that grew about sixfold',
  text: 'I was Assistant Examination Officer in 2021 and Examination Officer from 2022 until I handed over in September 2026.',
  bars: [
    ['Students in 2021', '300+', 300],
    ['Students at handover, September 2026', '1,850', 1850]
  ]
};

const duties = [
  ['CTIARD', 'Convener of the university’s Centre for Technology, Innovation and Advanced Research Development. I’m launching its research incubator.'],
  ['Journals', 'Founder and Editor-in-Chief of JTIARD, the Journal of Technology Innovation and Advanced Research Development. Pioneering Associate Editor of Bridges, now the faculty journal.'],
  ['Faculty', 'Served on the faculty conference committees in 2022, 2024 and 2026, reviewed papers and chaired a session.'],
  ['Compliance', 'Compliance Officer for Computer Science, Software Engineering, Cybersecurity and Information Technology.'],
  ['Peer review', 'Reviewer for Elsevier, 2024, and Springer Nature, 2024 and 2025.'],
  ['Public lecture', 'AI adoption, for the Lagos State Records and Archives Bureau (LASRAB), 2026.'],
  ['Memberships', 'Nigeria Computer Society (NCS), IEEE, and the Internet Society Nigeria Chapter.'],
  ['Programmes', 'Coordinated Software Engineering before it became a department of its own.']
];

export default {
  title: 'Leadership and service',
  description: 'CTIARD, examinations, journals, faculty committees, compliance, peer review and memberships.',
  scene: 'hall',
  content: growth(exams) + '\n' + facts(duties, 'duties')
};
