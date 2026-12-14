// The harbour list: who came by sea, and a way to call them.
import { VOYAGES } from '../data/voyages.js';
import { call } from '../story.js';
import { quiet } from './bubble.js';
import { button, el } from './dom.js';
import { makePanel } from './panels.js';

const panel = makePanel('book', 'roll');
panel.sheet.querySelector('ul').append(...VOYAGES.map(v => {
  const { ta, en, goods, tune } = v.harbour, li = el('li'), b = button(() => { panel.hide(); quiet(); call(v); });
  b.append(el('b', ta, { lang: 'ta' }), ' ', el('span', en), ' ', el('small', `${goods} ♪ ${tune}`)); li.append(b); return li;
}));
addEventListener('click', e => { if (panel.isOpen && !panel.sheet.contains(e.target) && !panel.tool.contains(e.target)) panel.hide(false); });
