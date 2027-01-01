import { link, links } from '../components/text.mjs';
import { publicationList } from '../components/publications.mjs';
import { profiles } from '../content/site.mjs';
import { papers } from '../content/papers.mjs';

export default {
  title: 'Publications',
  description: 'Journal articles, conference papers, preprints and reports by Emmanuel Adediran, 2022 to 2026.',
  lead: `Journal articles, conference papers and preprints on software faults, trustworthy AI and computing in universities. Also on ${links(profiles.slice(0, 2), ', ')} and ${link(...profiles[2])}.`,
  read: true,
  scene: 'books',
  content: publicationList(papers)
};
