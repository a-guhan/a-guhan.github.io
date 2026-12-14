import { W, horizon, ink, night, size, still } from '../engine/stage.js';
import { clock, now, struck, trip } from '../story.js';
import { crayon, curve, fill, pen, ring, sow } from '../engine/hand.js';
import { lamp } from './coast.js';

// Thanjavur's Big Temple: plinth, two-storey sanctum, stepped tower, dome, finial. (0, 0) is the middle of its foot.
export const drawTemple = g => {
  const box = (x, y, w, h, colour, opts) => { const b = [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]]; crayon(g, b, colour, { gap: 5, width: 4, slip: 1.5, ...opts }); pen(g, [...b, b[0]].flatMap(q => [q, q]), { width: 1.6, wob: .6 }); };
  box(-62, 0, 52, 8, ink.orange, { angle: .1 }); box(-62, -8, 44, 24, ink.gold); box(-62, -32, 52, 5, ink.red, { angle: .1 }); // pillared hall
  [-78, -67, -57, -46].forEach(x => pen(g, [[x, -8], [x, -20], [x, -31]], { width: 2.2, wob: .4 }));
  box(0, 0, 100, 11, ink.orange, { angle: .1 }); box(0, -11, 80, 20, ink.gold); box(0, -31, 86, 4, ink.red, { angle: .1 }); box(0, -35, 78, 16, ink.gold); box(0, -51, 84, 4, ink.red, { angle: .1 });
  [-30, -18, 18, 30].forEach(x => { pen(g, [[x, -12], [x, -21], [x, -30]], { width: 1.5, wob: .4 }); pen(g, [[x, -36], [x, -43], [x, -50]], { width: 1.5, wob: .4 }); });
  fill(g, curve([[-8, -11], [-8, -24], [0, -30], [8, -24], [8, -11]], false), night ? ink.gold : ink.plum);
  if (night) { lamp(g, 0, -18, 1.7); for (let x = -84; x <= 48; x += 12) lamp(g, x, -9, .7); lamp(g, 0, -207, 1.3); }
  for (let i = 0, y = -55, w = 74; i < 10; i++) { // the tower, tier by tier
    const h = 12.2 - i * .35; box(0, y, w, h, i % 2 ? ink.orange : ink.gold, { angle: i % 2 ? .7 : -.7, gap: 4.5 });
    for (let x = -w / 2 + 6; x < w / 2 - 2; x += 10.5) pen(g, [[x - 3, y - 2], [x - 2.5, y - h * .6], [x, y - h * .8], [x + 2.5, y - h * .6], [x + 3, y - 2]], { colour: i % 2 ? ink.ink : ink.red, width: 1.3, wob: .3, twice: false });
    if (night) for (let x = -w / 2; x <= w / 2 + 1; x += w / (i < 6 ? 6 : 4)) lamp(g, x, y - h + 1, .62);
    y -= h; w -= 5.1;
    if (i === 9) {
      const dome = curve([[-11, y], [-17, y - 9], [-13, y - 20], [0, y - 27], [13, y - 20], [17, y - 9], [11, y]]);
      crayon(g, dome, ink.pink, { gap: 4, width: 4, slip: 1, tint: .5 }); pen(g, dome, { close: true, width: 2, wob: .5 });
      [-7, 0, 7].forEach(x => pen(g, [[x * .8, y], [x * 1.3, y - 11], [x * .3, y - 25]], { width: 1.2, twice: false, wob: .3 }));
      pen(g, [[0, y - 26], [0, y - 34], [0, y - 43]], { colour: ink.gold, width: 5, wob: .3 }); pen(g, ring(0, y - 33, 4, 7), { close: true, width: 1.5, wob: .3 });
    }
  }
};

export const drawRing = (g, k) => { // the sound, spreading from the temple
  const age = (clock - struck) / 2.8; if (still.matches || age > 1 || !trip.bells?.some(b => now() >= b - .5 && now() < b + 4)) return;
  sow(1500 + k);
  [0, .22, .44].forEach((late, i) => { const v = age * 1.4 - late; if (v <= 0 || v > 1) return; const q = (16 + v * 62) * size, x = W * .875, y = horizon - 118 * size;
    [Math.PI, 0].forEach(side => pen(g, [-.6, -.3, 0, .3, .6].map(a => [x + Math.cos(side + a) * q, y + Math.sin(side + a) * q]), { colour: [ink.red, ink.gold, ink.violet][i], width: 3.2 * size, wob: .8, twice: false, alpha: 1 - v })); });
};
