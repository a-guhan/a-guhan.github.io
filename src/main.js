// Starts everything and keeps it moving.
import { VOYAGES } from './data/voyages.js';
import { canvas, evening, night, resized, setNight, still } from './engine/stage.js';
import { keep, recall } from './engine/store.js';
import { FESTIVAL, celebrate, endsByItself, festivalSky, usualNight } from './hunt/festival.js';
import { hunt } from './hunt/index.js';
import { build, drawSome, redraw, show } from './scene/index.js';
import { writeNow } from './scene/lettering.js';
import { band, heard, row, toll } from './sound/index.js';
import { beat, call, clock, now, setBeat, ship, steer, tick, trip } from './story.js';
import './ui/book.js';
import { quiet, showTalk } from './ui/bubble.js';
import { $, el } from './ui/dom.js';
import './ui/harbour.js';
import { mapOpen } from './ui/map.js';
import { closePanels } from './ui/panels.js';

const sky = $('sky'); let before = 0, last = trip, idle = 0;

const paint = () => { redraw(true); show(); showTalk(); };
const setup = () => { build(); steer(); paint(); };
const turn = to => { setNight(to); document.documentElement.style.colorScheme = to ? 'dark' : 'light'; sky.setAttribute('aria-pressed', to); setup(); };

const follow = () => { // when another voyage begins, its music and its sky come with it
  if (trip === last) return false; last = trip;
  if (band && !mapOpen()) band.mood(trip.mood);
  const to = festivalSky(); if (to !== null) turn(to);
  if (trip === FESTIVAL) endsByItself(() => call(VOYAGES[0]));
  return true;
};
const run = time => {
  requestAnimationFrame(run);
  const gone = Math.min(.1, (time - before) / 1000); before = time;
  if (still.matches) { // nothing moves, but someone may call a ship or be spoken to
    if (idle++ % 10) return; // a few looks a second are plenty
    const was = trip; steer(); if (trip !== was) { follow(); paint(); } else { show(); showTalk(); } return;
  }
  const was = now(), had = ship; tick(gone);
  if (trip.bells?.some(b => was < b && was + gone >= b)) toll();
  steer(); const fresh = follow() || ship && !had; if (ship && !had && trip.kind === 'navay' && heard()) band.conch();
  const n = Math.floor(clock * 8); if (fresh || n !== beat) { setBeat(n); redraw(fresh); }
  drawSome(); row(); show(); showTalk();
};

$('told').replaceChildren(...VOYAGES.flatMap(v => v.tale).flatMap(([, ta, en]) => [el('span', ta + '. ', { lang: 'ta' }), en + '. ']));
sky.addEventListener('click', () => { keep('sky', night ? 'day' : 'night'); turn(!night); });
evening.addEventListener('change', () => recall('sky') || turn(evening.matches));
still.addEventListener('change', setup);
hunt.addEventListener('complete', () => setTimeout(() => { closePanels(false); quiet(); celebrate(); }, 4500)); // time to read the last leaf

turn(usualNight());
document.fonts.load('40px Kavivanar', 'அa').catch(() => {}).then(() => { writeNow(); if (still.matches) paint(); });
new ResizeObserver(() => { if (resized()) setup(); }).observe(canvas);
requestAnimationFrame(time => { before = time; run(time); });
