// Find a subject in the scene, sending for its ship if need be, and point it out.
import { VOYAGES } from '../data/voyages.js';
import { canvas, still } from '../engine/stage.js';
import { settled } from '../scene/shrine/look.js';
import { call, called, go, now, place, ship, trip } from '../story.js';
import { point, quiet, say } from './bubble.js';
import { cast } from './cast.js';
import { closePanels } from './panels.js';

let waiting = 0;
export const seek = (key, shown) => { // with a fact, they tell it; without one, they are only ringed
  closePanels(true); clearInterval(waiting); quiet(); canvas.scrollIntoView({ block: 'nearest' });
  const voyage = VOYAGES.find(v => v.key === key), name = voyage ? 'Ship' : key, from = performance.now(), home = cast.find(c => c.name === name)?.place;
  if (home && home !== place) go(home);
  let turned = false; // inside, look towards them first
  const there = () => place === home && !voyage || voyage && trip === voyage && !called && ship && (still.matches || now() > trip.stops - 1.2 && now() < trip.leaves + 1);
  if (voyage && !there()) call(voyage, true);
  const look = () => {
    const one = there() && cast.find(c => c.name === name); if (one && one.turn && !turned) { turned = true; one.turn(); return false; }
    const who = one && settled() && cast.find(c => c.name === name && c.box());
    if (who) { clearInterval(waiting); shown ? say(who, { shown }) : point(who); } else if (performance.now() - from > 12000) clearInterval(waiting);
    return !!who;
  };
  if (!look()) waiting = setInterval(look, 120);
};
