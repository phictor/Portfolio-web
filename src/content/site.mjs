/* Details that appear on every page. */
export const site = {
  name: 'Emmanuel Adediran',
  homeTitle: 'Dr Emmanuel Adediran | Software Engineering and Computer Science, Lead City University', // what Google shows for the home page
  url: 'https://emmaadediran.vercel.app', // if the site gets its own domain, change it here and in `person` below
  email: 'adediran.emmanuel@lcu.edu.ng',
  legal: [
    'Dr Emmanuel Adebowale Adediran, Department of Software Engineering, Lead City University, Ibadan, Nigeria',
    'Convener and Director, Centre for Technology, Innovation and Advanced Research Development (CTIARD)',
    '© 2026–2027 Emmanuel Adediran'
  ],
  icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23232f86'/%3E%3Cpath d='M3 20 9 10h14l6 10z' fill='%23e0683c'/%3E%3Cpath d='M6 20h20v7H6z' fill='%23fff'/%3E%3C/svg%3E",
  person: {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://emmaadediran.vercel.app/#person",
    "name": "Emmanuel Adediran",
    "alternateName": ["Emmanuel Adebowale Adediran", "Dr Emmanuel Adediran"],
    "description": "Director of the Centre for Technology, Innovation and Advanced Research Development (CTIARD) at Lead City University, Ibadan, Nigeria, and Editor-in-Chief of the Journal of Technology, Innovation and Advanced Research Development (JTIARD). Research interests include software engineering, robotics and EEG research.",
    "knowsAbout": ["Software engineering", "Computer science", "Software fault prediction", "Trustworthy AI", "Automated code verification", "Robotics", "Electroencephalography (EEG)"],
    "url": "https://emmaadediran.vercel.app/",
    "honorificPrefix": "Dr",
    "jobTitle": [
      "Director, CTIARD",
      "Editor-in-Chief, JTIARD"
    ],
    "affiliation": {
      "@type": "ResearchOrganization",
      "name": "Centre for Technology, Innovation and Advanced Research Development",
      "alternateName": "CTIARD"
    },
    "worksFor": {
      "@type": "CollegeOrUniversity",
      "name": "Lead City University"
    },
    "sameAs": [
      "https://scholar.google.com/citations?user=i-OIwjIAAAAJ",
      "https://orcid.org/0000-0002-4064-4607",
      "https://openalex.org/A5137002956",
      "https://www.researchgate.net/profile/Emmanuel-Adediran-5",
      "https://www.linkedin.com/in/emmanuel-adediran-162160100",
      "https://github.com/phictor"
    ]
  } // for search engines
};

/* The name of the column and what it is about. */
export const column = {
  name: 'The Adediran Perspective',
  about: 'A weekly column examining technology, education, research and contemporary society.',
  topics: ['Education', 'Technology', 'Public institutions', 'Research', 'Work and money', 'Environment', 'Culture and sport', 'Society'],
  start: ['a-perfect-reference-can-still-be-wrong', 'give-the-pupil-a-second-opinion', 'one-drain-three-names-and-a-missing-link'] // "Start here": three file names from src/columns
};

/* The menu, in order: [text, address]. */
export const menu = [
  ['Research', 'research.html'],
  ['Teaching', 'teaching.html'],
  ['Publications', 'publications.html'],
  ['Columns', 'columns.html'], // shown once there is a column
  ['Products', 'products.html'],
  ['Service', 'service.html'],
  ['Career', 'career.html'],
  ['Contact', 'contact.html']
];

/* Profiles on other sites: [name, address]. */
export const profiles = [
  ['Google Scholar', 'https://scholar.google.com/citations?hl=en&amp;user=i-OIwjIAAAAJ'],
  ['ORCID', 'https://orcid.org/0000-0002-4064-4607'],
  ['ResearchGate', 'https://www.researchgate.net/profile/Emmanuel-Adediran-5'],
  ['LinkedIn', 'https://www.linkedin.com/in/emmanuel-adediran-162160100'],
  ['GitHub', 'https://github.com/phictor']
];
