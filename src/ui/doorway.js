// Inside the temple: looking round it by dragging, arrows or keys, and the way back out.
import { W, canvas, still } from '../engine/stage.js';
import { keep, recall } from '../engine/store.js';
import { bounds, quarter, spin, straight } from '../scene/shrine/look.js';
import { go, place } from '../story.js';
import { quiet } from './bubble.js';
import { $ } from './dom.js';
import { anyOpen } from './panels.js';

const main = document.querySelector('main'), leave = $('leave'), hint = $('hint'), turns = [[$('left'), -1], [$('right'), 1]], inside = () => place === 'shrine';
const looked = () => { hint.hidden = true; keep('looked', 'yes'); quiet(); };

export const crossed = () => { // once we are in, or out again
  const lost = document.activeElement === document.body || main.contains(document.activeElement) && document.activeElement.hidden || document.activeElement === leave; straight();
  main.classList.toggle('inside', inside()); for (const b of [leave, ...turns.map(t => t[0])]) b.hidden = !inside(); hint.hidden = !inside() || recall('looked') === 'yes';
  if (inside()) leave.focus({ preventScroll: true }); else if (lost) [...document.querySelectorAll('button')].find(b => b.ariaLabel?.startsWith('Temple'))?.focus({ preventScroll: true });
};
const out = () => { if (inside()) { hold = null; main.classList.remove('held'); quiet(); go('shore'); } };
leave.addEventListener('click', out);
for (const [b, way] of turns) b.addEventListener('click', () => { looked(); quarter(way); });
addEventListener('keydown', e => { // heard before a panel closes, which Escape also does
  if (!inside() || anyOpen()) return; if (e.key === 'Escape') out();
  const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (way) { e.preventDefault(); looked(); quarter(way); }
}, true);

// Dragging works from anywhere in the scene, even on someone who can be touched: a drag is not a touch.
let hold = null, dragged = false;
main.addEventListener('pointerdown', e => { dragged = false; if (inside() && e.isPrimary && !e.target.closest('section, #roll, .tool, #leave, .turn')) hold = { id: e.pointerId, from: e.clientX, x: e.clientX, at: e.timeStamp, speed: 0 }; });
addEventListener('pointermove', e => {
  if (!hold || e.pointerId !== hold.id) return; if (!dragged && Math.abs(e.clientX - hold.from) < 7) return;
  if (!dragged) { dragged = true; hold.x = e.clientX; hold.at = e.timeStamp; looked(); main.classList.add('held'); return; }
  const a = -(e.clientX - hold.x) / bounds().half * Math.min(1.6, 700 / W + .6), past = Math.max(1, e.timeStamp - hold.at) / 1000; spin(a); hold.speed = hold.speed * .6 + a / past * .4; hold.x = e.clientX; hold.at = e.timeStamp;
});
const drop = e => { if (!hold || e.pointerId !== hold.id) return; if (!still.matches && dragged && e.type === 'pointerup' && e.timeStamp - hold.at < 90) spin(0, Math.max(-5, Math.min(5, hold.speed))); hold = null; main.classList.remove('held'); };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
main.addEventListener('click', e => { if (dragged && (e.target === canvas || e.target.closest('main > button'))) { dragged = false; e.stopPropagation(); e.preventDefault(); } }, true);
