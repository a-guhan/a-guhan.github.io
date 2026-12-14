// The hall is drawn on four flat layers and projected in strips when the view turns.
import { D, H, W, ink, screen, still } from '../../engine/stage.js';
import { layer, wipe } from '../../engine/hand.js';
import { beat } from '../../story.js';
import { angleTo, bounds, gaze, NORTH } from './look.js';
import { muralRevision } from './murals.js';
import { drawFixed, drawMoving } from './walls.js';

const FLIPS = 2, MOST = 24e6;
let walls = [], waiting = [], fine = 1, panorama, rendered, revision = 0, muralsDrawn = 0;

const sheet = () => {
  const { left, top, wide, tall } = bounds(), g = layer(wide, tall, fine);
  g.translate(-left, -top);
  return g;
};
const fixed = (wall, n) => {
  const w = walls[wall];
  if (w.fixed[n]) return;
  w.fixed[n] = sheet();
  drawFixed(w.fixed[n], wall, n);
  revision++;
};
const inView = () => {
  const edge = Math.atan(W / 2 / bounds().half);
  return walls.map((_, i) => i).filter(i => Math.abs(angleTo(i)) < Math.PI / 4 + edge);
};

export const clearHall = () => { walls = []; waiting = []; panorama = rendered = null; };
const prepare = () => {
  const { wide, tall } = bounds();
  fine = Math.min(D, Math.sqrt(MOST / (wide * tall * 4 * (FLIPS + 1))));
  walls = [0, 1, 2, 3].map(() => ({ fixed: [], moving: null }));
  waiting = still.matches ? [] : [[0, 1], [1, 0], [3, 0], [2, 0], [1, 1], [3, 1], [2, 1]];
  panorama = layer(W, H);
};
const move = (wall, k) => {
  const w = walls[wall];
  if (w.moving) wipe(w.moving);
  else w.moving = sheet();
  drawMoving(w.moving, wall, k);
  revision++;
};
export const hallParts = k => {
  if (!walls.length) prepare();
  return inView().map(i => () => { if (walls[i]) move(i, k); });
};

const paintWall = (wall, flip) => {
  const { half, eye, top, tall } = bounds();
  const a = angleTo(wall), edge = Math.atan(W / 2 / half), w = walls[wall];
  const from = W / 2 + half * Math.tan(Math.max(-edge, -Math.PI / 4 - a));
  const to = W / 2 + half * Math.tan(Math.min(edge, Math.PI / 4 - a));
  const lean = Math.abs(Math.sin(a)), step = lean < .002 ? W : Math.max(2, Math.min(48, .6 * half / (eye * 1.4 * lean)));
  const on = x => half * Math.tan(Math.atan((x - W / 2) / half) + a);
  for (const g of [w.fixed[flip] || w.fixed[0], w.moving]) {
    for (let x = from; x < to; x += step) {
      const end = Math.min(to, x + step + .6), u = on(x), v = on(end);
      const m = Math.atan(((x + end) / 2 - W / 2) / half), s = Math.cos(m + a) / Math.cos(m);
      panorama.drawImage(g.canvas, (u + half) * fine, 0, Math.max(.5, (v - u) * fine), tall * fine,
        x, eye + (top - eye) * s, end - x, tall * s);
    }
  }
};

export const showHall = () => {
  if (!walls.length) prepare();
  if (muralsDrawn !== muralRevision) {
    muralsDrawn = muralRevision;
    walls[NORTH].fixed = [];
  }
  const seen = inView(), flip = still.matches ? 0 : Math.floor(beat / 2) % FLIPS;
  for (const i of seen) {
    fixed(i, 0);
    if (!walls[i].moving) move(i, 0);
  }
  // Warm one offscreen layer at a time before the visitor turns to it.
  const next = waiting.shift();
  if (next) fixed(...next);
  if (!rendered || rendered.yaw !== gaze() || rendered.flip !== flip || rendered.revision !== revision) {
    panorama.fillStyle = ink.paper;
    panorama.fillRect(0, 0, W, H);
    for (const i of seen) paintWall(i, flip);
    rendered = { yaw: gaze(), flip, revision };
  }
  screen.drawImage(panorama.canvas, 0, 0, W, H);
};
