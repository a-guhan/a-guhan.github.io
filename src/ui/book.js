// The palm-leaf book: found facts are written in, the rest are blank leaves with a hint.
import { FACTS, SUBJECTS } from '../data/facts/index.js';
import { MURALS, muralCredit } from '../data/murals.js';
import { PLACES } from '../data/places.js';
import { SOURCES } from '../data/sources.js';
import { VOYAGES } from '../data/voyages.js';
import { hunt, leaves, startAgain } from '../hunt/index.js';
import { celebrate } from '../hunt/festival.js';
import { band } from '../sound/index.js';
import { quiet } from './bubble.js';
import { $, button, el } from './dom.js';
import { showPlace } from './map.js';
import { makePanel } from './panels.js';
import { seek } from './seek.js';

const SHELVES = [
  ...SUBJECTS.map(s => ({ ...s, leaves: FACTS.filter(f => f.about === s.key && !f.music), go: f => seek(f.about, f), hint: () => seek(s.key) })),
  { ta: 'இசை', en: 'The music', ask: ['கப்பல்களை மீண்டும் தொடுங்கள்', 'Keep touching each ship to hear of its music'], leaves: FACTS.filter(f => f.music), go: f => { seek(f.about, f); band?.cue(VOYAGES.find(v => v.key === f.about).mood); }, hint: () => seek(FACTS.find(f => f.music && !leaves.has(f.id)).about) },
  { ta: 'வரைபடம்', en: 'On the map', ask: ['வரைபடத்தில் ஊர்களைத் தொடுங்கள்', 'Touch the places on the map'], leaves: PLACES.map(p => ({ ...p, ta: `${p.name[0]}: ${p.ta}`, en: `${p.name[1]}: ${p.en}` })), go: p => showPlace(p.id, leaves.has(p.id)), hint: () => showPlace() },
];
const count = $('count'), shelf = $('leaves'), reveal = $('reveal'), again = $('again'), replay = $('replay');
let all = false;

const leaf = (f, go) => {
  const li = el('li', '', { className: leaves.has(f.id) ? 'leaf' : 'leaf faint' }), b = button(() => go(f)), from = el('a', SOURCES[f.source].title, { className: 'source' });
  b.append(el('span', f.ta, { lang: 'ta' }), el('span', f.en));
  from.href = SOURCES[f.source].url;
  li.append(b, from);
  const mural = MURALS.find(m => m.en === f.about);
  if (mural) {
    const credit = el('a', 'Museum reproduction · Rainer Halama / Wikimedia Commons', { className: 'source artwork' });
    credit.href = muralCredit(mural);
    const related = FACTS.find(entry => entry.id === mural.related);
    const title = SUBJECTS.find(subject => subject.key === related.about);
    const visit = button(() => seek(related.about, all || leaves.has(related.id) ? related : undefined));
    visit.className = 'related';
    visit.append(el('span', title.ta, { lang: 'ta' }), ' · Related: ' + title.en);
    li.append(credit, visit);
  }
  return li;
};
const blank = (n, s) => {
  const li = el('li', '', { className: 'leaf blank' }), b = button(s.hint);
  b.append(el('span', s.ask[0], { lang: 'ta' }), el('span', s.ask[1]), el('small', n === 1 ? '1 blank leaf' : `${n} blank leaves`)); li.append(b); return li;
};
const write = () => {
  const { scrollTop } = panel.sheet;
  $('tally').textContent = leaves.complete ? `All ${leaves.total} leaves found. The book is whole.` : `${leaves.count} of ${leaves.total} leaves found`; $('bar').value = leaves.count; $('bar').max = leaves.total;
  reveal.hidden = leaves.complete; reveal.setAttribute('aria-pressed', all); reveal.textContent = all ? 'Hide what I have not found' : 'Show everything'; replay.hidden = !leaves.complete; again.hidden = !leaves.count;
  shelf.replaceChildren(...SHELVES.flatMap(s => {
    const h = el('h3', s.ta, { lang: 'ta' }), en = el('span', ` · ${s.en}`, { lang: 'en' }), ul = el('ul'), shown = s.leaves.filter(f => all || leaves.has(f.id)), hidden = s.leaves.length - shown.length;
    h.append(en); ul.append(...shown.map(f => leaf(f, s.go))); if (hidden) ul.append(blank(hidden, s)); return [h, ul];
  }));
  panel.sheet.scrollTop = scrollTop;
};
const panel = makePanel('lore', 'facts', { opened: write });
const badge = () => { count.textContent = leaves.count || ''; panel.tool.setAttribute('aria-label', `The palm-leaf book: ${leaves.count} of ${leaves.total} leaves found`); };

reveal.addEventListener('click', () => { all = !all; write(); });
again.addEventListener('click', () => { if (confirm(`Empty the book? All ${leaves.count} leaves you found will be blank again.`)) startAgain(); });
replay.addEventListener('click', () => { panel.hide(); quiet(); celebrate(); });
hunt.addEventListener('change', () => { badge(); if (panel.isOpen) write(); }); badge();
