import { cards, block, stack } from '../components/cards.mjs';
import { mail } from '../components/mail.mjs';
import { link } from '../components/text.mjs';

const write = (text, subject) => mail({ text, subject });

const reasons = [
  { title: 'Collaborate on research', text: 'Fault prediction, checking AI-written code, trustworthy AI or benchmark design. Tell me the question, the data you have and where you hope to publish.', links: [write('Propose a collaboration', 'Research collaboration')] },
  { title: 'Ask about supervision', text: 'For undergraduate, master’s and doctoral projects. Tell me your programme, the problem you want to study and what you have read or built so far.', links: [write('Ask about supervision', 'Research supervision'), link('See the areas I supervise', 'teaching.html#research-supervision')] },
  { title: 'Invite me to speak', text: 'Lectures, seminars and training on AI adoption and software engineering. Tell me the audience, the date, the place and the length.', links: [write('Send an invitation', 'Invitation to speak')] },
  { title: 'Talk about software', text: 'Provenir, Bytechain or a product you want built. Tell me what your team does now and what goes wrong.', links: [write('Start a conversation', 'Software enquiry'), link('See the products', 'products.html')] }
];

export default {
  title: 'Contact',
  description: 'Write to Emmanuel Adediran about research collaboration, supervision, talks and training, or software.',
  lead: 'Pick the reason that fits. Each one opens an email with the subject filled in.',
  read: true,
  scene: 'bridge',
  content: stack(block('What is it about?', cards(reasons, 'two'), `<p>To view code, go to ${link('GitHub', 'https://github.com/phictor')}. For anything else, write to ${mail()}.</p>`))
};
