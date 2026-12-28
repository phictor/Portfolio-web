import { facts } from '../components/text.mjs';
import { degrees, timeline } from '../components/career.mjs';

/* [year, degree, where] */
const studies = [
  ['Ongoing', 'MBA', 'Ahmadu Bello University, Zaria'],
  ['2025', 'PhD', 'Software Engineering, Lead City University'],
  ['2022', 'MSc', 'Software Engineering, Lead City University'],
  ['2019', 'BSc', 'Computer Information Science, Lead City University']
];

/* Roles on the chart. from: "year-month". months: how long, left out while the role continues. */
const roles = {
  university: [
    { title: 'Lecturer, Software Engineering', text: 'Board of computing departments, Lead City University, since October 2021', from: '2021-10' },
    { title: 'Examination Officer', text: 'Assistant in 2021, substantive from 2022 to September 2026', from: '2021-10', months: 60 },
    { title: 'Convener, CTIARD', text: 'Approved by the university council, since May 2025', from: '2025-05' },
    { title: 'PGD Coordinator and Compliance Officer', text: 'Board of computing departments, since 2026', from: '2026-01' }
  ],
  industry: [
    { title: 'Founder and CEO, EA Hub', text: 'Since September 2016', from: '2016-09' },
    { title: 'Independent software developer', text: 'Since 2017', from: '2017-01' }
  ],
  earlier: {
    title: 'Earlier roles, 2018 to 2021',
    roles: [
      { title: 'Lead Developer, web design', text: 'EPINEC Nigeria, March 2021', from: '2021-03', months: 1 },
      { title: 'ICT Assistant and company representative', text: 'City Business Computers, Anambra State salary module, 2019–2020', from: '2019-01', months: 12 },
      { title: 'Android Software Developer', text: 'City Business Computers, Lagos, May–November 2018', from: '2018-05', months: 7 }
    ]
  }
};

const more = [
  ['Selected honours', 'AFRETEC Scholar, 2025. Outstanding Student of the Year, Computer Science, Lead City University, 2017.'],
  ['Professional development', '16 Elsevier Researcher Academy certificates in publication ethics, AI in research and research methods, 2026. Committee of Provosts and Postgraduate Studies Certificate, 2024 and 2025. Huawei ICT Associate training, 2020.'],
  ['Tools I work in', 'PyTorch, Python, Java, C++, Kotlin, JavaScript, PHP and SQL.']
];

export default {
  title: 'Education and career',
  description: 'Degrees, university and industry roles, honours and professional development.',
  lead: 'From building apps and websites to a PhD in Software Engineering, and lecturing at Lead City University since 2021.',
  scene: 'road',
  content: [degrees(studies), timeline(roles), facts(more, 'awards')].join('\n')
};
