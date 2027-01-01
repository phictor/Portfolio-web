/* Finds columns by words and topic. The results are copies of the entries already on the page. */
import { $ } from '../services/page.js';

const STEP = 10; // how many results show at a time
const simple = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');

export function useFinder() {
  const box = $('finder'), browse = $('browse');
  if (!box || !browse) return;
  const input = $('find'), found = $('found'), count = $('count'), more = $('more');
  const tabs = [...box.querySelectorAll('.tabs button')];
  const all = [...browse.querySelectorAll('.cards>li')].map(li => ({ li, topic: li.dataset.topic, text: simple(li.querySelector('h3').textContent + ' ' + li.querySelector('.text').textContent) }));
  let topic = '', shown = STEP;

  function show() {
    const words = simple(input.value).split(/\s+/).filter(Boolean), active = words.length > 0 || topic !== '';
    const hits = active ? all.filter(c => (!topic || c.topic === topic) && words.every(w => c.text.includes(w))) : [];
    tabs.forEach(t => t.setAttribute('aria-pressed', t.value === topic));
    browse.hidden = active;
    found.hidden = !hits.length;
    found.replaceChildren(...hits.slice(0, shown).map(c => c.li.cloneNode(true)));
    more.hidden = hits.length <= shown;
    count.textContent = !active ? '' : hits.length ? `${hits.length} column${hits.length > 1 ? 's' : ''}` : 'No columns match. Try another word or topic.';
  }
  const restart = () => { shown = STEP; show(); };
  const choose = value => { topic = tabs.some(t => t.value === value) ? value : ''; restart(); };
  /* A topic link, such as columns.html#research, opens that topic. */
  function follow() {
    const value = location.hash.slice(1);
    if (!value || !tabs.some(t => t.value === value)) return;
    input.value = '';
    choose(value);
    box.scrollIntoView();
    tabs.find(t => t.value === value).scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  input.oninput = restart;
  tabs.forEach(t => { t.onclick = () => { choose(t.value); history.replaceState(null, '', topic ? '#' + topic : location.pathname); }; });
  more.onclick = () => { const next = shown; shown += STEP; show(); found.children[next]?.querySelector('a').focus(); };
  box.hidden = false;
  addEventListener('hashchange', follow);
  show();
  follow();
}
