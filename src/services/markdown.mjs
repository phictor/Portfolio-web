/* Turns the simple formatting used in columns into HTML: headings, bold, italics, links, lists and quotations. */
export const escape = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LINK = /\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+|[\w./#-]+)\)/g;

/* The words alone, for summaries and reading time. */
export const plain = t => t.replace(LINK, '$1').replace(/^\s*(#+|>|[-*]|\d+\.)\s+/gm, '').replace(/\*+/g, '').replace(/\s+/g, ' ').trim();

/* Links are set aside first, so an asterisk in an address stays as it is. */
const inline = text => {
  const kept = [], words = t => t.replace(/\*\*(?=\S)(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(?=\S)(.+?)\*/g, '<em>$1</em>');
  return words(escape(text).replace(LINK, (_, name, url) => `\u0001${kept.push(`<a href="${url}">${words(name)}</a>`) - 1}\u0001`)).replace(/\u0001(\d+)\u0001/g, (_, n) => kept[n]);
};

const items = (lines, mark) => lines.reduce((all, l) => { if (mark.test(l)) all.push(l.replace(mark, '')); else all[all.length - 1] += ' ' + l.trim(); return all; }, []).map(t => `<li>${inline(t)}</li>`).join('');

export const markdown = text => text.replace(/^(#{1,6} .*)$/gm, '\n$1\n').split(/\n\s*\n/).map(b => b.replace(/^\n+|\s+$/g, '')).filter(Boolean).map(block => {
  const lines = block.split('\n'), dash = /^\s*[-*•]\s+/, number = /^\s*\d+[.)]\s+/;
  if (/^#{1,6} /.test(block)) return /^#{1,2} /.test(block) ? `<h2>${inline(block.replace(/^#+ /, ''))}</h2>` : `<h3>${inline(block.replace(/^#+ /, ''))}</h3>`;
  if (dash.test(lines[0])) return `<ul>${items(lines, dash)}</ul>`;
  if (number.test(lines[0])) return `<ol>${items(lines, number)}</ol>`;
  if (lines[0].startsWith('>')) return `<blockquote><p>${inline(lines.map(l => l.replace(/^>\s?/, '')).join(' '))}</p></blockquote>`;
  return `<p>${inline(lines.map(l => l.trim()).join(' '))}</p>`;
}).join('\n');
