import { mail } from '../components/mail.mjs';
import { doc, updatedOn } from '../components/doc.mjs';

const updated = '30 December 2026';

/* Each section: its title, then its paragraphs. */
const sections = [
  [
    'Who runs this site',
    'This is the personal website of Dr Emmanuel Adebowale Adediran, Department of Software Engineering, Lead City University, Ibadan, Nigeria. I’m also Convener and Director of the university’s Centre for Technology, Innovation and Advanced Research Development (CTIARD).',
    `For anything on this page, write to ${mail()}.`
  ],
  [
    'Your privacy',
    'This site has no contact form, account, newsletter, advert or analytics, and it doesn’t load anything from other companies while you read it.',
    'The company that hosts the site may record technical details of each visit, such as your IP address, browser and the time, to deliver the pages and keep them secure. Its own privacy policy covers that.',
    'If you email me, I receive your address and whatever you write. I use it to reply and to deal with what you asked about. I don’t sell it or add you to a mailing list. My email is provided by Lead City University.',
    'You can ask me what I hold about you, or ask me to correct or delete it. If you’re in Nigeria and unhappy with my answer, you can complain to the Nigeria Data Protection Commission. Elsewhere, you can contact your own data protection authority.'
  ],
  [
    'Cookies and your choice of look',
    'This site sets no cookies. It’s bright by day and dark by night in Ibadan. If you press the button in the top bar to change that, your browser remembers the one word “dark” or “light” so that the next page matches. If you pause the moving picture, it remembers that in the same way. Neither leaves your device, and changing back or clearing your browser data removes it.'
  ],
  [
    'Links to other sites',
    'Papers, profiles and code open on other sites, such as Google Scholar, ORCID and journal pages. Those sites have their own privacy and cookie policies.'
  ],
  [
    'Using this site',
    'The site is for general information about my work. I try to keep it accurate, but details can go out of date. If something is wrong, tell me and I’ll look into it.',
    'Research results are described with their limits. The pages linked beside each result are the full record. Products marked as prototypes aren’t offered for sale here, and nothing on this site is an offer or a contract.'
  ],
  [
    'Copyright',
    'The text, page design and illustrations are © 2026–2027 Emmanuel Adediran. You’re welcome to link to the site and to quote short passages with credit. Published papers belong to their authors or publishers, under the terms on each paper’s page.',
    'The illustrations were drawn for this site, with no stock photos. The typeface is Rethink Sans, used under the <a href="fonts/OFL.txt">SIL Open Font License</a>. Product and company names belong to their owners.'
  ],
  [
    'Accessibility',
    'The site is designed to work with a keyboard, a screen reader and enlarged text. If your device is set to reduce motion, nothing on the site moves by itself. Everyone else can stop the moving picture with the button beside the clock.',
    `If any part is hard to use, write to ${mail()} and I’ll send you the information another way.`
  ]
];

export default {
  title: 'Privacy, terms and accessibility',
  description: 'How Emmanuel Adediran’s website handles privacy, cookies, copyright and accessibility.',
  read: true,
  scene: 'woods',
  content: doc(sections, updatedOn(updated))
};
