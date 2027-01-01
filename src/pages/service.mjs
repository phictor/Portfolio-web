import { doc } from '../components/doc.mjs';
import { growth } from '../components/growth.mjs';
import { link } from '../components/text.mjs';

const journal = 'https://doi.org/10.66555/jtiard'; // the journal's DOI, which follows it to a new address
const issue = 'https://jtiard-jrn-geafpvot.manus.space/issues/nse-ibadan-2026-conference-special-issue';

/* In order of professional significance. */
const sections = [
  [
    'Research leadership',
    'I’ve led the university’s Centre for Technology, Innovation and Advanced Research Development (CTIARD) as Convener and Director since May 2025, with the approval of the university council. I’m launching its research incubator, with tracks in AI and software engineering.'
  ],
  [
    'Editorial leadership',
    'I’m the founder and Editor-in-Chief of the Journal of Technology, Innovation and Advanced Research Development (JTIARD), which CTIARD publishes. ' + link('Visit the journal website', journal),
    'Its inaugural issue, the NSE Ibadan 2026 conference special issue, came out on 29 December 2026 with 27 open-access papers from the Ibadan Branch conference of the Nigerian Society of Engineers. I wrote the editorial, “What Happens After the Design?” ' + link('Read the inaugural issue', issue),
    'I was also a pioneering Associate Editor of Bridges, now the faculty journal.'
  ],
  [
    'Academic programme coordination',
    'Since 2026 I’ve been PGD Coordinator for the board of computing departments: Computer Science, Software Engineering, Cybersecurity and Information Technology.',
    'I coordinated Software Engineering before it became a department of its own.'
  ],
  [
    'Institutional compliance',
    'I’m Compliance Officer for the same four computing programmes. I was also a key member of the department’s 2022 accreditation exercise.'
  ],
  [
    'Examination administration',
    'I was Assistant Examination Officer in 2021 and Examination Officer from 2022 until I handed over in September 2026. The department grew about sixfold in that time.',
    { html: growth([
      ['Students in 2021', '300+', 300],
      ['Students at handover, September 2026', '1,850', 1850]
    ]) }
  ],
  [
    'Scholarly peer review',
    'Reviewer for Elsevier, 2024, and Springer Nature, 2024 and 2025.',
    'I served on the faculty conference committees in 2022, 2024 and 2026, reviewed papers and chaired a session.'
  ],
  [
    'Professional memberships',
    'Nigeria Computer Society (NCS), IEEE, and the Internet Society Nigeria Chapter.'
  ],
  [
    'Public lecture',
    'AI adoption, for the Lagos State Records and Archives Bureau (LASRAB), 2026.'
  ]
];

export default {
  title: 'Leadership and service',
  description: 'Dr Emmanuel Adediran is the Director of CTIARD at Lead City University and founder and Editor-in-Chief of JTIARD. Leadership, editing and service.',
  lead: 'I convene a research centre, founded its journal, and help run and safeguard the computing programmes at Lead City University.',
  scene: 'hall',
  content: doc(sections)
};
