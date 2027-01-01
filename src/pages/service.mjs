import { cards, pair, block, stack } from '../components/cards.mjs';
import { growth } from '../components/growth.mjs';
import { link } from '../components/text.mjs';

const journal = 'https://doi.org/10.66555/jtiard'; // the journal's DOI, which follows it to a new address
const issue = 'https://jtiard-jrn-geafpvot.manus.space/issues/nse-ibadan-2026-conference-special-issue';

/* The most significant role, then two stacks of cards. */
const first = [
  {
    kind: 'Since May 2025', title: 'Research leadership',
    text: 'I’ve led the university’s Centre for Technology, Innovation and Advanced Research Development (CTIARD) as Convener and Director since May 2025, with the approval of the university council. I’m launching its research incubator, with tracks in AI and software engineering.'
  }
];

const leading = [
  {
    kind: 'Current', title: 'Editorial leadership',
    text: [
      'I’m the founder and Editor-in-Chief of the Journal of Technology, Innovation and Advanced Research Development (JTIARD), which CTIARD publishes.',
      'Its first special issue came out on 29 December 2026, with 27 open-access papers from the 2026 conference of the Nigerian Society of Engineers, Ibadan Branch. I wrote the editorial, “What Happens After the Design?”',
      'I was also a pioneering Associate Editor of Bridges, now the faculty journal.'
    ],
    links: [link('Visit the journal website', journal), link('Read the special issue', issue)]
  },
  {
    kind: '2022 to 2026', title: 'Scholarly peer review',
    text: [
      'Reviewer for Elsevier, 2024, and Springer Nature, 2024 and 2025.',
      'I served on the faculty conference committees in 2022, 2024 and 2026, reviewed papers and chaired a session.'
    ]
  },
  {
    kind: '2026', title: 'Public lecture',
    text: 'AI adoption, for the Lagos State Records and Archives Bureau (LASRAB).'
  },
  {
    kind: 'Current', title: 'Professional memberships',
    text: 'Nigeria Computer Society (NCS), IEEE, and the Internet Society Nigeria Chapter.'
  }
];

const serving = [
  {
    kind: 'Since 2026', title: 'Academic programme coordination',
    text: [
      'PGD Coordinator for the board of computing departments: Computer Science, Software Engineering, Cybersecurity and Information Technology.',
      'I coordinated Software Engineering before it became a department of its own.'
    ]
  },
  {
    kind: 'Since 2026', title: 'Institutional compliance',
    text: 'I’m Compliance Officer for the same four computing programmes. I was also a key member of the department’s 2022 accreditation exercise.'
  },
  {
    kind: '2021 to 2026', title: 'Examination administration',
    text: 'I was Assistant Examination Officer in 2021 and Examination Officer from 2022 until I handed over in September 2026. The department grew about sixfold in that time.',
    html: growth([
      ['Students in 2021', '300+', 300],
      ['Students at handover, September 2026', '1,850', 1850]
    ])
  }
];

export default {
  title: 'Leadership and service',
  description: 'Dr Emmanuel Adediran is the Director of CTIARD at Lead City University and founder and Editor-in-Chief of JTIARD. Leadership, editing and service.',
  lead: 'I convene a research centre, founded its journal, and help run and safeguard the computing programmes at Lead City University.',
  scene: 'hall',
  content: stack(block('What I lead and how I serve', cards(first, 'main'), pair(leading, serving, 3)))
};
