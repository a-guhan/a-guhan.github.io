// Puts the picture together. Slow parts are drawn on their own layers, eight times a second like a flipbook,
// one part to a frame so that no frame has much to do; every frame then lays the layers over one another.
import { H, W, horizon, ink, line, measure, screen, size, still } from '../engine/stage.js';
import { fill, layer, pen, ring, wipe } from '../engine/hand.js';
import { REACH, arrived, beat, called, clock, now, place, ship, trip } from '../story.js';
import { drawFleet, resizeFleet, showFleet } from '../hunt/fleet.js';
import { talking } from '../ui/bubble.js';
import { showCargo } from './cargo.js';
import { drawLamps, drawShine } from './coast.js';
import { divers, drawDiver, given } from './divers.js';
import { FISH, drawFish, fishes, showFish } from './fish.js';
import { KING, drawKing } from './king.js';
import { drawNote, drawWord } from './lettering.js';
import { drawRaft } from './raft.js';
import { drawSea } from './sea.js';
import { drawShip } from './ships/index.js';
import { drawFolk, drawHall } from './shrine.js';
import { drawBack } from './sky.js';
import { drawRing } from './temple.js';

let back, hall = [], people, sea, front, word, note, boat, k = 0, todo = [];

const PARTS = [
  () => { wipe(sea); drawSea(sea, horizon, line, k, clock); drawShine(sea, k, trip.fleet ? 34 : 11); drawRaft(sea, k); },
  () => { wipe(front); drawSea(front, line, H, k, clock); divers.forEach(d => drawDiver(front, d, k)); },
  () => {
    const t = now(), x = W * KING; wipe(word); drawWord(word, k, still.matches ? 1 : Math.min(1, clock / 1.9)); drawLamps(word);
    word.save(); word.translate(x, horizon - 8 * size); word.scale(size * 1.1, size * 1.1);
    drawKing(word, k, clock, ship ? Math.max(-1, Math.min(1, (ship.x - x) / (W * .2))) : -1, trip.fleet || !still.matches && t > trip.stops && t < trip.gone - 5 ? 1 : 0); word.restore();
    drawRing(word, k);
  },
  () => {
    const t = now(), n = trip.tale.findLastIndex(l => t >= l[0]), [from, ta, en] = trip.tale[n], ends = trip.tale[n + 1]?.[0] ?? trip.gone - 1;
    wipe(note); drawNote(note, k, t - from, still.matches ? 0 : Math.max(0, Math.min(1, (t - ends + .9) / .9)), 1, ta, en);
  },
  () => { if (ship) { wipe(boat); boat.save(); boat.scale(size, size); boat.translate(REACH, 300); drawShip(trip.kind, boat, k, clock, ship.rowing); boat.restore(); } if (trip.fleet) drawFleet(k); },
];
const INSIDE = [() => { wipe(people); drawFolk(people, k); }];
const finish = () => { todo.forEach(part => part()); todo = []; };

export const redraw = (atOnce = false) => { finish(); k = still.matches ? 0 : beat % 3; todo = (place === 'shore' ? PARTS : INSIDE).slice(); if (atOnce) finish(); };
export const drawSome = () => todo.shift()?.();

const showPearls = () => divers.forEach(d => { // the divers' pearls, going aboard
  const u = given(d) / 1.7; if (u < 0 || u > 1) return;
  const a = [W * d.x + 23 * size, H * d.y - 67 * size], b = [ship.x, line - 48 * size], at = v => [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v - Math.sin(v * Math.PI) * 95 * size];
  for (let i = 4; i >= 0; i--) { const v = u - i * .045; if (v > 0) { screen.globalAlpha = i ? .5 - i * .1 : 1; fill(screen, ring(...at(v), (i ? 5 : 9) * size, 14), i ? ink.gold : '#fff'); } }
  screen.globalAlpha = 1; pen(screen, ring(...at(u), 9 * size, 12), { close: true, width: 2, wob: 0 });
});

const showInside = () => {
  if (!hall.length) hall = [0, 1, 2].map(n => { const g = layer(W, H); drawHall(g, n); return g; });
  screen.drawImage(hall[still.matches ? 0 : Math.floor(beat / 2) % 3].canvas, 0, 0, W, H); screen.drawImage(people.canvas, 0, 0, W, H);
};
const fadeIn = () => { // a moment of plain paper between one place and the other
  const left = still.matches ? 0 : 1 - (clock - arrived) / .7; if (left <= 0) return;
  screen.globalAlpha = left; screen.fillStyle = ink.paper; screen.fillRect(0, 0, W, H); screen.globalAlpha = 1;
};
export const show = () => {
  screen.clearRect(0, 0, W, H); if (place === 'shore') showShore(); else showInside(); fadeIn();
};
const showShore = () => {
  const put = g => screen.drawImage(g.canvas, 0, 0, W, H), fading = called ? Math.max(0, 1 - (clock - called.at) / .7) : 1;
  put(back[still.matches ? 0 : Math.floor(beat / 2) % 3]); put(word); if (talking) screen.globalAlpha = .18; put(note); screen.globalAlpha = 1; put(sea);
  if (trip.fleet) showFleet(fading);
  if (ship) {
    screen.save(); screen.translate(ship.x, line + 6 * size + Math.sin(clock * 1.5) * 4 * size); screen.scale(ship.way, 1); screen.rotate(Math.sin(clock * 1.1) * .018); screen.globalAlpha = fading;
    screen.drawImage(boat.canvas, -REACH * size, -300 * size, REACH * 2 * size, 345 * size); screen.restore();
  }
  put(front); showFish();
  if (ship) { showPearls(); showCargo(); }
};

export const build = () => { // everything that depends on the size of the window or the time of day
  measure(); hall = []; // drawn again when next seen
  back = [0, 1, 2].map(n => { const g = layer(W, H); drawBack(g, n); return g; });
  [sea, front, word, note, people] = Array.from({ length: 5 }, () => layer(W, H));
  boat = layer(REACH * 2 * size, 345 * size); resizeFleet();
  FISH.forEach((colours, i) => { fishes[i] = [0, 1, 2].map(n => { const s = size * 1.05, g = layer(100 * s, 70 * s); g.scale(s, s); drawFish(g, colours, n); return g; }); });
};
