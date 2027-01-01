import { product } from '../components/products.mjs';
import { cards, block, stack } from '../components/cards.mjs';

const products = [
  {
    title: 'Provenir',
    stage: 'Prototype',
    text: 'Scores how far an AI-assisted software change can be trusted.',
    facts: [
      ['For', 'Software teams that use AI to write code'],
      ['Built with', 'Policy rules and a GitHub integration'],
      ['My part', 'Founder and developer']
    ],
    art: '<path d="M0 0h400v260H0z" fill="#e8764a"/><path d="M0 190 400 120v140H0z" fill="#c4502a"/><path d="M70 60h190v170H70z" fill="#7d2a18" opacity=".35"/><path d="M58 46h190v170H58z" fill="#fff"/><path d="M76 70h70v10H76zM76 118h110v10H76zM76 190h90v10H76z" fill="#c9cfee"/><path d="M58 90h190v18H58z" fill="#ffd9c7"/><path d="M76 94h96v10H76z" fill="#c4502a"/><path d="M58 138h190v42H58z" fill="#d5e8dc"/><path d="M76 143h130v10H76zM76 164h100v10H76z" fill="#2f7a55"/><circle cx="292" cy="150" r="66" fill="#7d2a18" opacity=".35"/><circle cx="284" cy="140" r="66" fill="#1d2870"/><path d="M242 156a44 44 0 1 1 84 0" fill="none" stroke="#5963b8" stroke-width="13" stroke-linecap="round"/><path d="M242 156a44 44 0 0 1 68-51" fill="none" stroke="#ffc9ae" stroke-width="13" stroke-linecap="round"/><path d="m262 142 16 16 30-34" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    title: 'Document and spreadsheet agents',
    stage: 'Prototype',
    text: 'AI agents that work through documents and spreadsheets.',
    facts: [
      ['Built with', 'A FastAPI backend'],
      ['My part', 'Founder and developer']
    ],
    art: '<path d="M0 0h400v260H0z" fill="#9fb0ff"/><path d="M0 170 400 90v170H0z" fill="#7f92f5"/><path d="M182 74h180v150H182z" fill="#232f86" opacity=".35"/><path d="M172 62h180v150H172z" fill="#fff"/><path d="M172 62h180v28H172z" fill="#1d2870"/><path d="M172 121h180M172 151h180M172 181h180M217 90v122M262 90v122M307 90v122" stroke="#c9cfee" stroke-width="3"/><path d="M262 121h45v30h-45z" fill="#ff9f78"/><path d="M270 168h29M226 137h27M316 198h27M226 198h27" stroke="#8d97d6" stroke-width="7"/><path d="M60 48h92l34 34v130H60z" fill="#232f86" opacity=".35" transform="translate(-4 14)"/><path d="M44 40h92l34 34v138H44z" fill="#ffe9dc"/><path d="M136 40v34h34z" fill="#e8a98a"/><path d="M62 72h54v10H62zM62 98h88v9H62zM62 118h88v9H62zM62 138h60v9H62zM62 170h88v9H62z" fill="#c4502a" opacity=".75"/><path d="M150 142h112" stroke="#171d4d" stroke-width="6" stroke-dasharray="2 13" stroke-linecap="round"/>'
  },
  {
    title: 'AgriSense',
    stage: 'Concept',
    text: 'A farming adviser that works in several languages.',
    facts: [
      ['For', 'Smallholder farmers in West Africa'],
      ['Stage', 'Set out in a concept note']
    ],
    art: '<path d="M0 0h400v260H0z" fill="#ffe3b8"/><circle cx="306" cy="78" r="40" fill="#fff6e2"/><path d="M0 128Q110 84 220 122T400 108v152H0z" fill="#8fc79b"/><path d="M0 156Q200 118 400 150v110H0z" fill="#2f7a55"/><path d="M168 142 40 260h50l92-119zM194 140l-52 120h48l18-120zM220 140l24 120h52l-62-119zM246 141l104 119h50v-20l-138-98z" fill="#1f5c45"/><g fill="#5fa873"><path d="M66 218q-26-4-28-30 26 4 28 30 2-26 28-30-2 26-28 30zM166 226q-28-4-30-34 28 6 30 34 2-28 30-34-2 30-30 34zM274 222q-28-4-30-32 28 4 30 32 2-28 30-32-2 28-30 32zM366 206q-22-4-24-26 22 4 24 26 2-22 24-26-2 22-24 26z"/></g><path d="M66 26h136a14 14 0 0 1 14 14v42a14 14 0 0 1-14 14h-92l-24 22V96H66a14 14 0 0 1-14-14V40a14 14 0 0 1 14-14z" fill="#fff"/><path d="M74 46h108v9H74zM74 66h74v9H74z" fill="#1f5c45"/>'
  }
];

const companies = [
  { kind: 'Founder and CEO', title: 'EA Hub', text: 'A software company I founded in 2016. It’s now a company limited by shares.' },
  { kind: 'Founder', title: 'Bytechain Technologies', text: 'Builds software from my research on code and AI.' }
];

export default {
  title: 'Products and companies',
  description: 'Provenir, document and spreadsheet agents, AgriSense, EA Hub and Bytechain Technologies.',
  lead: 'I’m the founder of EA Hub and Bytechain Technologies, where I’m turning my research into software. Two products are prototypes and one is a concept.',
  scene: 'bridge',
  content: stack(block('Products', cards(products.map(product))), block('Companies', cards(companies, 'two')))
};
