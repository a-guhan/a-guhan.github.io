// Touch anyone and they speak: what they are doing, then a piece of history, unfound ones first.
import { FACTS } from '../data/facts/index.js';
import { H, W, canvas, ink, night, screen, size, still } from '../engine/stage.js';
import { pen, ring, sow } from '../engine/hand.js';
import { discover, leaves } from '../hunt/index.js';
import { person } from '../scene/people.js';
import { heard, toll } from '../sound/index.js';
import { beat, clock, place } from '../story.js';
import { cast, subjectOf } from './cast.js';
import { $, button, el } from './dom.js';

export let talking = null;
let hush = 0, spot = null, burst = null, lit = null, pair = null, sat = -1;
const bubble = $('says'), last = {}, flip = () => beat % 3 * 17;

const face = el('canvas'), close = face.getContext('2d'); face.setAttribute('aria-hidden', 'true');
const sit = () => { // a close look at whoever is aboard
  const d = Math.min(2, devicePixelRatio || 1), [people, plays, a, b] = pair, t = still.matches ? 0 : clock; sat = beat;
  if (face.width !== 220 * d) { face.width = 220 * d; face.height = 116 * d; } close.setTransform(d, 0, 0, d, 0, 0); close.clearRect(0, 0, 220, 116); sow(14000 + flip());
  person(close, 58, 104, people, t, { colour: a, big: 1.72, hail: true }); person(close, 152, 104, people, t + 1, { colour: b, plays, big: 1.72 });
};

const choose = key => { // an unfound fact if there is one, otherwise the next in turn
  const all = FACTS.filter(f => f.about === key); if (!all.length) return null;
  const fresh = all.find(f => !leaves.has(f.id)); if (fresh) return fresh;
  return all[last[key] = ((last[key] ?? -1) + 1) % all.length];
};
export const quiet = () => { clearTimeout(hush); bubble.classList.remove('on'); talking = lit = null; };
// `shown` is a fact picked from the book: it is pointed out in the scene, but showing is not finding.
export const say = (who, { event, shown } = {}) => {
  if (who.enter && !shown) { if (heard()) toll(); quiet(); return void who.enter(); }
  if (who.name === 'Temple' && heard()) toll();
  const room = canvas.getBoundingClientRect(), [x, y] = who.box() || [W / 2, H / 2], here = event?.detail ? [event.clientX - room.left, event.clientY - room.top] : [x, y];
  spot = who.says ? null : here; burst = { at: here, from: performance.now() }; lit = shown ? who : null;
  const fact = shown || choose(subjectOf(who)), parts = []; pair = who.pair?.() || null;
  if (pair) { sit(); parts.push(face); }
  if (who.says) { const [ta, en] = who.says(); parts.push(el('i', ta, { lang: 'ta' }), el('i', en)); }
  if (fact) parts.push(el('b', fact.ta, { lang: 'ta' }), el('span', fact.en)); else parts.push(el('b', 'எதைத் தொட்டாலும் ஒரு வரலாறு உண்டு', { lang: 'ta' }), el('span', 'Touch anything: it has a history to tell'));
  if (fact && !shown && discover(fact.id)) parts.push(el('small', `✦ new leaf, ${leaves.count} of ${leaves.total}`));
  bubble.replaceChildren(...parts); bubble.classList.add('on'); talking = who; clearTimeout(hush);
  hush = setTimeout(quiet, 8500); follow();
};
export const point = who => { quiet(); lit = who; hush = setTimeout(quiet, 6000); }; // ring someone, and let them be touched

const spotlight = () => { // everything else falls back while one thing is pointed out
  const at = lit?.box(); if (!at) return;
  const [x, y, w, h] = at, a = Math.max(34, w * size * .62), b = Math.max(34, h * size * .62); sow(15000 + flip());
  screen.save(); screen.globalAlpha = .66; screen.fillStyle = night ? '#14102e' : '#fff'; screen.beginPath(); screen.rect(0, 0, W, H); screen.ellipse(x, y, a, b, 0, 0, 6.2832); screen.fill('evenodd'); screen.restore();
  pen(screen, ring(x, y, a, 26, b / a), { colour: ink.red, width: 4.5, close: true, wob: 1.6 });
};
const sparkle = () => { // a small burst where the touch landed
  if (!burst || still.matches) return; const u = (performance.now() - burst.from) / 650; if (u >= 1) return void (burst = null);
  const tones = [ink.gold, ink.red, ink.teal, ink.violet];
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + .2, d = (12 + (1 - (1 - u) ** 2) * (i % 2 ? 46 : 32)) * Math.max(size, .7); pen(screen, [0, .5, 1].map(m => [burst.at[0] + Math.cos(a) * (d + m * 11 * (1 - u)), burst.at[1] + Math.sin(a) * (d + m * 11 * (1 - u))]), { colour: tones[i % 4], width: 4, wob: 0, twice: false, alpha: 1 - u }); }
};
let wide = 0, tall = 0; // the bubble's size, noted when it changes: asking every frame would force a layout
new ResizeObserver(() => { wide = bubble.offsetWidth; tall = bubble.offsetHeight; }).observe(bubble);
const follow = () => cast.forEach(who => { // keep each button, and the bubble, with its owner
  if (who.button.hidden !== (who.place !== place)) who.button.hidden = !who.button.hidden;
  const at = who.box(), style = who.button.style, set = (name, value) => { if (who[name] !== value) style[name] = who[name] = value; };
  set('pointerEvents', at ? '' : 'none'); if (!at) { if (talking === who && place !== 'shore') bubble.classList.remove('on'); return; }
  const w = Math.round(Math.max(44, at[2] * size)), h = Math.round(Math.max(44, at[3] * size));
  set('width', w + 'px'); set('height', h + 'px'); set('transform', `translate(${(at[0] - w / 2).toFixed(1)}px, ${(at[1] - h / 2).toFixed(1)}px)`);
  if (talking !== who) return;
  const [x, y] = spot ? [spot[0], spot[1] - 22] : [at[0], at[1] - h / 2 - 8];
  const left = Math.max(8, Math.min(W - wide - 10, x - wide / 2)), top = left + wide > W - 290 || place !== 'shore' ? 54 : 6; // below the tools, when under them
  bubble.style.transform = `translate(${left}px, ${Math.max(top, y - tall)}px)`;
});
export const showTalk = () => { spotlight(); sparkle(); follow(); if (talking && pair && beat !== sat) sit(); };

for (const who of cast) {
  who.button = button(event => say(who, { event })); who.button.setAttribute('aria-label', who.enter ? who.name + ': step inside' : who.says ? who.name + ': what are you doing?' : who.name + ': tell me something');
  who.button.addEventListener('focus', () => { if (who.button.matches(':focus-visible')) who.focus?.(); });
  bubble.before(who.button);
}
