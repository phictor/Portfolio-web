/* Courses taught, in the six groups shown on the Teaching page: { title, text, courses: [code, title] }.
   Add a course only once its official title is confirmed. The counts on the page follow this list. */
export const courseGroups = [
  {
    title: 'Computer Science and Artificial Intelligence',
    text: 'First steps in computing, programming in Java and C++, how computers work, and AI.',
    courses: [
      ['COS 101', 'Introduction to Computing Sciences'],
      ['COS 111', 'Problem Solving'],
      ['COS 201', 'Computer Programming I (Java)'],
      ['COS 211', 'Computer Programming II'],
      ['CSC 101', 'Introduction to Computer Science'],
      ['CSC 111', 'Introduction to Problem Solving'],
      ['CSC 205', 'Operating Systems'],
      ['CSC 211', 'C++ Programming'],
      ['LCU-CSC 214', 'Assembly Language'],
      ['CSC 219', 'Assembly Language II'],
      ['CSC 301', 'Structured Programming'],
      ['CSC 407', 'Computer System Performance and Evaluation'],
      ['CSC 411', 'Artificial Intelligence']
    ]
  },
  {
    title: 'Software Engineering and Architecture',
    text: 'How software is specified, designed, built, managed and kept working.',
    courses: [
      ['SEN 201', 'Software Engineering I'],
      ['SEN 205', 'Software Requirement and Design'],
      ['SEN 312', 'Software Engineering Innovation and New Technology'],
      ['SEN 401', 'Software Engineering II'],
      ['SEN 405', 'Computer Software Architecture and Design'],
      ['SEN 408', 'Software Configuration, Maintenance and Management']
    ]
  },
  {
    title: 'Mobile and Web Technologies',
    text: 'Websites, servers and phone apps, from a first web page to pervasive computing.',
    courses: [
      ['LCU-COS 109', 'Introduction to Web Computing'],
      ['CSC 102', 'Introduction to Web Computing'],
      ['CSC 403', 'Web Development'],
      ['LCU-IFT 201', 'Introduction to Web Development'],
      ['IFT 301', 'Mobile Application Development'],
      ['LCU-IFT 306', 'Integrative Programming and Technologies'],
      ['IFT 311', 'Web Server Administration'],
      ['IFT 312', 'Web Development and Content Management Systems'],
      ['IFT 403', 'Mobile and Pervasive Computing'],
      ['IFT 404', 'Mobile Application Development']
    ]
  },
  {
    title: 'Information Systems and Multimedia',
    text: 'Games, 3D modelling, speech and intelligent systems, with software for health records.',
    courses: [
      ['ISM 301', 'Game Development I'],
      ['ISM 401', '3D Modelling and Technology'],
      ['ISM 404', 'Digital Speech Processing'],
      ['ISM 413', 'Systems and Artificial Intelligence'],
      ['HIM 204', 'C++ Programming'],
      ['HIM 304', 'Software Applications in Health Information Management']
    ]
  },
  {
    title: 'Mathematics and Computational Methods',
    text: 'Calculus, the analysis of algorithms, and simulation.',
    courses: [
      ['MTH 102', 'Calculus'],
      ['MTH 112', 'Calculus'],
      ['CSC 404', 'Computer Simulation and Modelling'],
      ['SEN 306', 'Algorithm and Complexity Analysis']
    ]
  },
  {
    title: 'Postgraduate Teaching and Research Supervision',
    text: 'Advanced courses in software engineering and computing, and the research I supervise.',
    courses: [
      ['CSC 602', 'Compiler Design'],
      ['CSC 612', 'Computer Architecture and Organisation'],
      ['CSC 700', 'Computational Methods'],
      ['SEN 602', 'Fundamentals of Software Requirements Engineering'],
      ['SEN 603', 'Fundamentals of Software Architecture and Design'],
      ['SEN 611', 'Software Project Management'],
      ['SEN 612', 'Object-Oriented Analysis and Design'],
      ['SEN 613', 'Mobile Application and Development'],
      ['SEN 708', 'Software Engineering'],
      ['SEN 808', 'Software Engineering'],
      ['RDG 703', 'Advanced Computing in Health Sciences']
    ],
    supervision: {
      text: 'I supervise undergraduate, master’s and doctoral research, from research methods and experimental evaluation to implementation and thesis writing. Areas I supervise:',
      areas: [
        'Software fault prediction and program analysis',
        'Verification of AI-written code',
        'Trustworthy AI and responsible machine learning',
        'Benchmark design and the evaluation of AI models',
        'Software testing, architecture and reproducibility'
      ]
    }
  }
];

const codes = courseGroups.flatMap(g => g.courses.map(c => c[0]));
const twice = codes.find((c, i) => codes.indexOf(c) !== i);
if (twice) throw new Error(`src/content/courses.mjs lists ${twice} twice`);
export const courseCount = codes.length;
