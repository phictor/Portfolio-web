import { cards, pair, block, stack } from '../components/cards.mjs';
import { spine } from '../components/career.mjs';

/* [when, degree, where] */
const studies = [
  ['Ongoing', 'MBA', 'Ahmadu Bello University, Zaria'],
  ['2025', 'PhD', 'Software Engineering, Lead City University'],
  ['2022', 'MSc', 'Software Engineering, Lead City University'],
  ['2019', 'BSc', 'Computer Information Science, Lead City University']
];

/* Each entry: [when, title, text, still going]. Newest first. */
const sections = [
  {
    title: 'Academic appointments',
    html: spine([
      ['Since October 2021', 'Lecturer, Software Engineering', 'Board of computing departments, Lead City University', true]
    ])
  },
  {
    title: 'Administrative leadership',
    html: spine([
      ['Since 2026', 'PGD Coordinator and Compliance Officer', 'Board of computing departments', true],
      ['Since May 2025', 'Convener and Director, CTIARD', 'Approved by the university council', true],
      ['2022 to September 2026', 'Examination Officer', 'Assistant Examination Officer in 2021'],
      ['Before it became a department', 'Coordinator, Software Engineering', 'Lead City University']
    ])
  },
  {
    title: 'Editorial leadership',
    html: spine([
      ['Current', 'Founder and Editor-in-Chief, JTIARD', 'Journal of Technology, Innovation and Advanced Research Development. First special issue, December 2026', true]
    ])
  },
  {
    title: 'Industry and entrepreneurship',
    html: spine([
      ['Since 2017', 'Independent software developer', 'PyTorch, Python, Java, C++, Kotlin, JavaScript, PHP and SQL', true],
      ['Since September 2016', 'Founder and CEO, EA Hub', '', true]
    ]) + `<details><summary>Earlier roles, 2018 to 2021</summary>${spine([
      ['March 2021', 'Lead Developer, web design', 'EPINEC Nigeria'],
      ['2019 to 2020', 'ICT Assistant and company representative', 'City Business Computers, Anambra State salary module'],
      ['May to November 2018', 'Android Software Developer', 'City Business Computers, Lagos']
    ])}</details>`
  },
  {
    title: 'Honours and professional development',
    html: spine([
      ['2026', '16 Elsevier Researcher Academy certificates', 'Publication ethics, AI in research and research methods'],
      ['2025', 'AFRETEC Scholar'],
      ['2024 and 2025', 'Committee of Provosts and Postgraduate Studies Certificate'],
      ['2020', 'Huawei ICT Associate training'],
      ['2017', 'Outstanding Student of the Year, Computer Science', 'Lead City University']
    ])
  }
];

export default {
  title: 'Education and career',
  description: 'Degrees, academic appointments, administrative leadership, industry roles, honours and professional development.',
  lead: 'From building apps and websites to a PhD in Software Engineering, and lecturing at Lead City University since 2021.',
  scene: 'road',
  content: stack(
    block('Degrees', cards(studies.map(([kind, title, text]) => ({ kind, title, text })), 'four')),
    block('Roles and honours', '<p class="key"><span>Continuing</span> <span>Completed</span></p>', pair(sections.slice(0, 3), sections.slice(3), 3))
  )
};
