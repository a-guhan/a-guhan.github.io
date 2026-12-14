// The map: places the Cholas ruled, raided and traded with, and the routes between them.
import { LAND } from '../data/land.js';
import { KEY, LEGS, PLACES, WAYS } from '../data/places.js';
import { SOURCES } from '../data/sources.js';
import { mid } from '../engine/hand.js';
import { discover, leaves } from '../hunt/index.js';
import { band, heard } from '../sound/index.js';
import { $, button, el } from './dom.js';

const TONE = { home: 'light-dark(#e8274b, #ff4567)', power: 'light-dark(#6b3df0, #a58bff)', trace: 'light-dark(#00a9b8, #16bccb)', trade: 'light-dark(#ffb31f, #ffc441)' };
const sheet = $('chart'), tells = $('tells'), at = ([x, y]) => [(x - 40) * 10, (38 - y) * 10];
const smooth = pts => { const q = pts.map(at); return 'M' + q[0] + q.slice(1, -1).map((a, i) => `Q${a} ${i === q.length - 3 ? q.at(-1) : mid(a, q[i + 2])}`).join(''); };
let current = PLACES[0].id;

sheet.querySelector('svg').innerHTML = `<defs><pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 4h9" stroke="${TONE.trade}" stroke-width="3" opacity=".4"/></pattern></defs><path class="land" d="${LAND}"/><path class="hatch" d="${LAND}"/>`
  + Object.entries(WAYS).map(([id, [kind, ...pts]]) => `<path class="way" data-way="${id}" style="stroke:${TONE[kind]}" d="${smooth(pts)}"/>`).join('')
  + PLACES.map(p => { const [x, y] = at(p.at), [dx, dy, anchor] = p.label; return `<g class="pin" data-id="${p.id}" transform="translate(${x} ${y})"><circle r="24" fill="transparent"/><circle r="${p.kind === 'home' ? 9 : 7.5}" style="fill:${TONE[p.kind]}"/><text x="${dx}" y="${dy}" text-anchor="${anchor}">${p.name[1].split(' (')[0]}</text></g>`; }).join('');
sheet.querySelector('.key').innerHTML = Object.entries(KEY).map(([k, v]) => `<span style="--c:${TONE[k]}"><i></i>${v}</span>`).join('');
$('places').replaceChildren(...PLACES.map(p => { const li = el('li'), b = button(() => visit(p.id)); b.dataset.id = p.id; b.textContent = p.name[1]; b.style.setProperty('--c', TONE[p.kind]); li.append(b); return li; }));
sheet.querySelector('svg').addEventListener('click', e => { const pin = e.target.closest('[data-id]'); if (pin) visit(pin.dataset.id); });

// go to a place. Opened from the book it is only shown; otherwise visiting it finds its leaf
export const visit = (id = current, finds = true) => {
  const p = PLACES.find(q => q.id === id), legs = LEGS[p.way] || [p.way], name = el('b', p.name[0], { lang: 'ta' }), from = el('a', SOURCES[p.source].title), credit = el('p', 'Source: ', { className: 'source' }); current = id;
  name.append(' · ', el('span', p.name[1])); from.href = SOURCES[p.source].url; credit.append(from);
  tells.replaceChildren(name, el('p', p.ta, { lang: 'ta' }), el('p', p.en), credit);
  if (finds && discover(id)) tells.append(el('small', `✦ new leaf, ${leaves.count} of ${leaves.total}`));
  sheet.querySelectorAll('.way').forEach(w => w.classList.toggle('hot', legs.includes(w.dataset.way))); sheet.querySelectorAll('.pin').forEach(q => q.classList.toggle('hot', q.dataset.id === id));
  $('places').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); if (heard()) band.mood(p.mood);
};
