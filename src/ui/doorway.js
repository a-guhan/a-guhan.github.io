// The way back out of the temple: a button, or Escape.
import { go, place } from '../story.js';
import { quiet } from './bubble.js';
import { $ } from './dom.js';
import { anyOpen } from './panels.js';

const leave = $('leave');
export const crossed = () => { // once we are in, or out again
  const inside = place === 'shrine', lost = document.activeElement === document.body || document.activeElement === leave; leave.hidden = !inside;
  if (inside) leave.focus({ preventScroll: true }); else if (lost) [...document.querySelectorAll('button')].find(b => b.ariaLabel?.startsWith('Temple'))?.focus({ preventScroll: true });
};
const out = () => { if (place !== 'shore') { quiet(); go('shore'); } };
leave.addEventListener('click', out);
addEventListener('keydown', e => { if (e.key === 'Escape' && !anyOpen()) out(); }, true); // heard before a panel closes, which Escape also does
