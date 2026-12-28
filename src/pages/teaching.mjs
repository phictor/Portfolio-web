import { facts } from '../components/text.mjs';

const duties = [
  ['Courses', 'Software engineering, machine learning, algorithms, computer systems, computational methods and mobile development, for undergraduates and postgraduates.'],
  ['Postgraduate', 'PGD Coordinator for the board of computing departments: Computer Science, Software Engineering, Cybersecurity and Information Technology.'],
  ['Supervision', 'Doctoral and master’s candidates, in research methods, experimental evaluation, implementation and thesis writing.'],
  ['Laboratories', 'I design software lab exercises and demonstrations that students can run again for themselves.'],
  ['Curriculum', 'Coursework, examinations and marking rubrics. Key member of the department’s 2022 accreditation exercise.'],
  ['Teaching materials', 'I’m writing a computing textbook for students across eight faculties.']
];

export default {
  title: 'Teaching and supervision',
  description: 'Courses, supervision, laboratories and curriculum work in software engineering and AI at Lead City University.',
  lead: 'I want students to build software, test it, and show that someone else can repeat the result.',
  scene: 'campus',
  tone: 'blush',
  content: facts(duties, 'duties')
};
