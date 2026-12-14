import { W, horizon, ink, line, night, screen, size, still } from '../engine/stage.js';
import { beat, now, ship, trip } from '../story.js';
import { curve, fill, pen, ring, shape, sharp, sow } from '../engine/hand.js';

const CARGO = { // each about 40 across, round (0, 0)
  cloth: g => [[8, ink.teal], [-2, ink.pink], [-12, ink.gold]].forEach(([y, c], i) => sharp(g, [[-19 + i, y], [19 - i, y], [19 - i, y + 9], [-19 + i, y + 9]], c, { gap: 4, line: 1.8, slip: .5, angle: .3 })),
  silk: g => [[-9, ink.red], [4, ink.violet]].forEach(([y, c]) => { sharp(g, [[-18, y - 5], [16, y - 5], [16, y + 6], [-18, y + 6]], c, { gap: 4, line: 1.8, slip: .5, angle: .1 }); pen(g, ring(17, y, 5.5, 9), { close: true, width: 2, wob: .3 }); }),
  pepper: g => { shape(g, curve([[-14, 16], [-16, -2], [-7, -12], [7, -12], [16, -2], [14, 16]]), night ? '#f3dcae' : ink.paper, { gap: 5, line: 2 }); [[-6, -13], [0, -16], [6, -13], [-3, -11], [4, -11]].forEach(([x, y]) => fill(g, ring(x, y, 3.2, 8), ink.ink)); },
  rice: g => { shape(g, curve([[-15, 15], [-16, -3], [-5, -11], [5, -11], [16, -3], [15, 15]]), ink.gold, { gap: 5, line: 2 }); pen(g, [[-6, -11], [0, -9], [6, -11]], { colour: ink.red, width: 4, wob: .3 }); },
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

export const showCargo = () => { // ashore first, then aboard
  if (!ship || still.matches) return; const t = now() - trip.stops, quay = [W * .655, horizon - 12 * size], deck = [ship.x, line - 66 * size];
  [...trip.land.map((k, i) => [k, deck, quay, .4 + i * .9]), ...trip.load.map((k, i) => [k, quay, deck, (trip.land.length ? 3 : 1.2) + i * 1.1])].forEach(([kind, a, b, at]) => {
    const u = (t - at) / 2.1; if (u < 0 || u > 1) return; const e = u * u * (3 - 2 * u), big = Math.min(1, u * 6, (1 - u) * 6) * size * 1.25;
    screen.save(); screen.translate(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - Math.sin(u * Math.PI) * 80 * size); screen.scale(big, big); screen.rotate(Math.sin(u * 6.3) * .12); sow(13000 + beat % 3 * 17); CARGO[kind](screen); screen.restore();
  });
};
