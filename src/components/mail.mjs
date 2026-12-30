/* The email address. It is stored backwards in the page and put together by js/hooks/use-mail.js,
   so programs that collect addresses don't find it. Without scripts the visitor reads "name at domain". */
import { site } from '../content/site.mjs';

const back = s => [...s].reverse().join('');
const [name, domain] = site.email.split('@');

/* `text` is what the link says; leave it out to show the address itself. */
export const mail = ({ text, subject, cls } = {}) => `<a${cls ? ` class="${cls}"` : ''} href="contact.html" data-mail="${back(name)} ${back(domain)}"${subject ? ` data-subject="${subject}"` : ''}${text ? '' : ' data-show'}>${text || `${name} at ${domain}`}</a>`;
