// Every ship at once, smaller, for the festival.
import { D, H, W, line, screen, size, still } from '../engine/stage.js';
import { layer, wipe } from '../engine/hand.js';
import { drawShip } from '../scene/ships/index.js';
import { REACH, clock, now } from '../story.js';

// kind, share of the width, rows forward of the waterline, side it sails in from
const FLEET = [['dhow', .13, -16, -1], ['junk', .69, -20, 1], ['thoni', .3, 22, -1], ['outrigger', .87, 20, 1], ['navay', .5, 8, -1]];
const SMALL = .52;
let layers = [];

export const resizeFleet = () => { layers = []; };
export const drawFleet = k => {
  if (!layers.length) layers = FLEET.map(() => layer(REACH * 2 * SMALL * size, 345 * SMALL * size));
  FLEET.forEach(([kind], i) => { const g = layers[i], s = SMALL * size; wipe(g); g.save(); g.setTransform(D * s, 0, 0, D * s, 0, 0); g.translate(REACH, 300); drawShip(kind, g, k, clock + i, .4); g.restore(); });
};
export const showFleet = fading => layers.forEach((g, i) => {
  const [, x, rows, side] = FLEET[i], u = still.matches ? 1 : Math.max(0, Math.min(1, (now() - .6 - i * .8) / 6)), s = SMALL * size;
  const from = side < 0 ? -REACH * s : W + REACH * s, at = from + (W * x - from) * (1 - (1 - u) ** 2);
  screen.save(); screen.globalAlpha = fading; screen.translate(at, line + rows * H / 700 + Math.sin(clock * 1.4 + i * 2) * 3 * size); screen.scale(-side, 1); screen.rotate(Math.sin(clock + i) * .016);
  screen.drawImage(g.canvas, -REACH * s, -300 * s, REACH * 2 * s, 345 * s); screen.restore();
});
