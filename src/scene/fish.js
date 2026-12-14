import { H, W, ink, screen, size, still } from '../engine/stage.js';
import { beat, clock } from '../story.js';
import { band, heard } from '../sound/index.js';
import { crayon, curve, fill, pen, ring, sow } from '../engine/hand.js';

// fish, jumping when they feel like it
export const FISH = [['orange', 'gold'], ['violet', 'pink'], ['teal', 'mint']], AIR = 2;

export const shoal = FISH.map((_, i) => ({ i, start: 2 + i * 1.7, x: .5, y: .86, way: 1 }));

export const leap = (f, when) => Object.assign(f, { wet: false, start: when, x: .1 + Math.random() * .8, y: .8 + Math.random() * .15, way: Math.random() < .5 ? 1 : -1 });

export const whereFish = f => { const t = (clock - f.start) / AIR, u = Math.max(0, Math.min(1, t)); return { t, x: W * f.x + (u - .5) * 190 * size * f.way, y: H * f.y + 12 * size - Math.sin(u * Math.PI) * 125 * size, tilt: -Math.cos(u * Math.PI) * 1.05 }; };

export const fishes = []; // each fish drawn three ways, ready to leap
export const drawFish = (g, [a, b], k) => { // nose to the right, 100 by 70
  sow(6000 + k * 19); g.translate(50, 35);
  const tail = curve([[-20, 0], [-40, -17], [-35, 0], [-40, 17]]); crayon(g, tail, ink[b], { gap: 4, slip: 1 }); pen(g, tail, { close: true, width: 2 });
  const fin = curve([[-8, -11], [-4, -25], [12, -13]]); crayon(g, fin, ink[b], { gap: 4, slip: 1 }); pen(g, fin, { close: true, width: 1.8 });
  const body = curve([[34, 1], [20, -12], [0, -15], [-17, -7], [-25, 0], [-17, 8], [0, 15], [20, 12]]); crayon(g, body, ink[a], { gap: 5, slip: 1.5, tint: .4 }); pen(g, body, { close: true, width: 2.4, wob: .7 });
  [-8, 1].forEach(x => pen(g, [[x, -8], [x + 5, 0], [x, 8]], { width: 1.7, wob: .5 })); pen(g, [[13, -9], [9, 0], [13, 9]], { width: 1.7, wob: .5 });
  fill(g, ring(22, -3, 4, 10), '#fff'); fill(g, ring(23, -3, 2, 8), '#2b1d5e');
};

export const showFish = () => shoal.forEach(f => {
  const p = still.matches ? { t: .5, x: W * [.16, .4, .86][f.i], y: H * [.8, .9, .84][f.i], tilt: 0 } : whereFish(f);
  if (p.t < 0) return;
  if (p.t >= 1 && !f.wet) { f.wet = true; if (heard()) band.splash(Math.max(-.9, Math.min(.9, p.x / W * 2 - 1)), .06, 1000, .35); }
  if (p.t > 1.3) return leap(f, clock + .8 + Math.random() * 4.5);
  const water = H * f.y, s = size * 1.05;
  if (p.t < 1) { screen.save(); if (!still.matches) { screen.beginPath(); screen.rect(0, 0, W, water); screen.clip(); } screen.translate(p.x, p.y); screen.scale(f.way, 1); screen.rotate(p.tilt); screen.drawImage(fishes[f.i][beat % 3].canvas, -50 * s, -35 * s, 100 * s, 70 * s); screen.restore(); }
  if (still.matches) return;
  [[0, -.5], [1, .5]].forEach(([at, side]) => { // splash going out, and coming back
    const q = (p.t - at) / .28 + (at ? .25 : 0); if (q < 0 || q > 1) return;
    for (let i = 0; i < 6; i++) { const a = Math.PI * (1.12 + i * .152), d = (12 + q * 34) * size; pen(screen, [[0, 0], [.5, .5], [1, 1]].map(([m]) => [W * f.x + side * 190 * size * f.way + Math.cos(a) * (d + m * 9 * size), water + Math.sin(a) * (d + m * 9 * size) + q * q * 22 * size]), { colour: i % 2 ? ink.teal : ink.blue, width: 4 * size, wob: 0, twice: false, alpha: 1 - q }); }
  });
});
