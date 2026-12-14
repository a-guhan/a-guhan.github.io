import { W, horizon, ink, line, night, screen, size, still } from '../engine/stage.js';
import { beat, clock, now, ship, trip } from '../story.js';
import { curve, fill, pen, ring, shape, sharp, sow } from '../engine/hand.js';
import { person } from './people.js';

const sack = (g, colour, tie) => { shape(g, curve([[-15, 15], [-16, -3], [-5, -11], [5, -11], [16, -3], [15, 15]]), colour, { gap: 5, line: 2 }); pen(g, [[-6, -11], [0, -9], [6, -11]], { colour: tie, width: 4, wob: .3 }); };

const CARGO = { // each about 40 across, round (0, 0)
  cloth: g => [[8, ink.teal], [-2, ink.pink], [-12, ink.gold]].forEach(([y, c], i) => sharp(g, [[-19 + i, y], [19 - i, y], [19 - i, y + 9], [-19 + i, y + 9]], c, { gap: 4, line: 1.8, slip: .5, angle: .3 })),
  silk: g => [[-9, ink.red], [4, ink.violet]].forEach(([y, c]) => { sharp(g, [[-18, y - 5], [16, y - 5], [16, y + 6], [-18, y + 6]], c, { gap: 4, line: 1.8, slip: .5, angle: .1 }); pen(g, ring(17, y, 5.5, 9), { close: true, width: 2, wob: .3 }); }),
  pepper: g => { shape(g, curve([[-14, 16], [-16, -2], [-7, -12], [7, -12], [16, -2], [14, 16]]), night ? '#f3dcae' : ink.paper, { gap: 5, line: 2 }); [[-6, -13], [0, -16], [6, -13], [-3, -11], [4, -11]].forEach(([x, y]) => fill(g, ring(x, y, 3.2, 8), ink.ink)); },
  rice: g => sack(g, ink.gold, ink.red),
  salt: g => sack(g, '#fffaf0', ink.teal),
  jar: g => { const j = curve([[-6, -17], [6, -17], [15, -2], [8, 17], [-8, 17], [-15, -2]]); fill(g, j, '#fff'); pen(g, j, { close: true, width: 2.2, wob: .4, colour: night ? ink.blue : ink.ink }); [-5, 3].forEach(y => pen(g, [[-12, y], [0, y + 5], [12, y]], { colour: ink.blue, width: 3, wob: .4 })); },
  wood: g => [[-7, 5], [7, 5], [0, -6]].forEach(([x, y]) => { pen(g, [[x - 17, y + 4], [x, y + 1], [x + 15, y - 3]], { width: 12, wob: .3, twice: false }); pen(g, [[x - 17, y + 4], [x, y + 1], [x + 15, y - 3]], { colour: ink.orange, width: 8, wob: .3, twice: false }); }),
  camphor: g => { sharp(g, [[-16, -4], [16, -4], [13, 15], [-13, 15]], ink.mint, { gap: 4, line: 2 }); [[-8, -8], [0, -11], [8, -8]].forEach(([x, y]) => { fill(g, ring(x, y, 5.5, 8), '#fff'); pen(g, ring(x, y, 5.5, 8), { close: true, width: 1.6, wob: .4, colour: night ? ink.teal : ink.ink }); }); },
  horse: g => { shape(g, curve([[-22, -4], [-8, -7], [8, -8], [15, -21], [22, -24], [31, -14], [27, -10], [20, -12], [15, 3], [-18, 4]]), ink.plum, { gap: 4, tint: .5, line: 2.2 }); [-17, -11, 8, 14].forEach((x, i) => pen(g, [[x, 2], [x + (i % 2 ? 3 : -3), 11], [x + (i % 2 ? 1 : -1), 20]], { width: 3.4, wob: .4 })); pen(g, [[-22, -4], [-29, 2], [-28, 12]], { width: 3.4 }); },
  buddha: g => { shape(g, curve([[-20, 18], [-19, 9], [-11, 6], [-12, -7], [0, -11], [12, -7], [11, 6], [19, 9], [20, 18]]), ink.gold, { gap: 4, tint: .6, line: 2.2, slip: .6 }); shape(g, ring(0, -18, 7.5, 12), ink.gold, { gap: 4, tint: .6, line: 2, slip: .4 }); pen(g, [[-2, -26], [0, -32], [2, -26]], { colour: ink.red, width: 3.5, wob: .2 }); pen(g, [[-10, 9], [0, 13], [10, 9]], { width: 2, wob: .3 }); },
  nataraja: g => { // the dancer in his ring of fire
    pen(g, ring(0, -6, 27, 18), { colour: ink.orange, width: 4.5, close: true, wob: .6 }); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; pen(g, [[Math.cos(a) * 28, -6 + Math.sin(a) * 28], [Math.cos(a) * 32, -6 + Math.sin(a) * 32], [Math.cos(a) * 36, -6 + Math.sin(a) * 36]], { colour: ink.red, width: 3, wob: .4, twice: false }); }
    const limb = (...q) => { pen(g, q, { width: 6.5, wob: .2, twice: false }); pen(g, q, { colour: ink.gold, width: 4, wob: .2, twice: false }); };
    limb([0, 2], [5, 11], [0, 22]); limb([0, 2], [-10, 4], [-16, -2], [-21, 3]); limb([0, -12], [12, -14], [19, -22]); limb([0, -12], [-12, -14], [-19, -22]); limb([0, -11], [10, -5], [14, -10]); limb([0, -11], [8, -3], [-9, -3]); limb([0, -13], [1, -5], [0, 3]);
    fill(g, ring(0, -20, 5.8, 10), ink.gold); pen(g, ring(0, -20, 5.8, 10), { close: true, width: 1.6, wob: .2 }); pen(g, [[-4, -25], [0, -31], [4, -25]], { width: 2.6, wob: .2 }); pen(g, [[-12, 23], [0, 25], [12, 23]], { width: 5, wob: .3 });
  },
};

const between = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const parcel = (kind, x, y, scale) => {
  screen.save(); screen.translate(x, y); screen.scale(scale, scale); CARGO[kind](screen); screen.restore();
};

const worker = ([x, y], way, mood, colour, walking, goods) => {
  const scale = .76 * size, step = walking && !still.matches ? Math.sin(clock * 13) : 0;
  screen.save(); screen.translate(x, y - (25 + Math.abs(step) * 3) * scale); screen.scale(way, 1);
  person(screen, 0, 0, mood, still.matches ? 0 : clock, { colour, big: scale, stride: 11 * step, carry: !!goods });
  if (goods === 'horse') {
    parcel(goods, 44 * scale, 7 * scale, .94 * scale);
    pen(screen, [[20 * scale, -10 * scale], [46 * scale, 0], [68 * scale, -4 * scale]], { width: 1.5 * size, wob: .3 });
  } else if (goods) parcel(goods, 18 * scale, -12 * scale, .66 * scale);
  screen.restore();
};

export const showDock = () => {
  const elapsed = now() - trip.stops, remaining = trip.leaves - now();
  if (elapsed <= 0 || remaining <= 0) return;
  const quay = [W * .615, horizon - 3 * size], deckHeight = trip.kind === 'thoni' ? 27 : 39;
  const deck = [ship.x + (W < 640 ? 0 : 34 * size), line + (6 - deckHeight + Math.sin(clock * 1.5) * 4) * size];
  const reach = Math.min(1, elapsed / .35, remaining / .65), end = between(quay, deck, reach);
  sow(13000 + beat % 3 * 17);
  pen(screen, [quay, end], { colour: ink.plum, width: 14 * size, wob: .8, twice: false });
  pen(screen, [quay, end], { colour: ink.orange, width: 10 * size, wob: .6, twice: false });
  for (let t = .05; t < reach; t += .08) {
    const [x, y] = between(quay, deck, t);
    pen(screen, [[x - 1, y - 4 * size], [x + 1, y + 4 * size]], { colour: ink.gold, width: 1.8 * size, wob: .3, twice: false });
  }

  const walk = (t, shore) => t < .8 ? between(deck, quay, t / .8) : between(quay, shore, (t - .8) / .2);
  const helper = [quay[0] + 24 * size, quay[1] + 2 * size];
  const ashore = [quay[0] + 46 * size, quay[1] + 7 * size];
  const out = (elapsed - .45) / 2.3, back = (3.3 - remaining) / 2.5;
  if (out >= 0 && back <= 1) worker(walk(Math.min(1, out, 1 - back), ashore), back > 0 ? -1 : 1, trip.mood, 'violet', out < 1 || back > 0);
  if (remaining > .65) worker(helper, -1, 'chola', 'mint', false);

  trip.land.forEach((kind, i) => {
    const horse = kind === 'horse', local = i > 0 && !horse;
    const t = (elapsed - 1.3 - i * 1.45) / 2.25, drop = [quay[0] + (12 + i * 19) * size, quay[1] + 9 * size];
    if (t >= 0 && t < 1) worker(walk(t, drop), 1, local ? 'chola' : trip.mood, local ? 'gold' : 'teal', true, kind);
    if (t >= 1 && horse) parcel(kind, drop[0] + 33 * size, drop[1] - 14 * size, .71 * size);
    if (t >= 1 && !horse) parcel(kind, drop[0], drop[1] - 9 * size, .55 * size);
  });
  trip.load.forEach((kind, i) => {
    const t = (elapsed - (trip.land.length ? 5.4 : 1.5) - i * 1.2) / 2.6;
    if (t >= 0 && t < 1) worker(walk(1 - t, helper), -1, 'chola', 'gold', true, kind);
  });
};
