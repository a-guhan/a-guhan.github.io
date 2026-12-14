import { H, W, ink, night, size } from '../engine/stage.js';
import { clock, now, trip } from '../story.js';
import { crayon, curve, fill, pen, ring, sow } from '../engine/hand.js';

// pearl divers: up for air, down, and back with a pearl
export const divers = [{ x: .24, y: .9, shift: 0, cloth: 'red' }, { x: .72, y: .95, shift: .9, cloth: 'violet' }];

export const given = d => !trip.pearls ? -1 : now() - trip.stops - 1 - d.shift; // above 0 once this diver's pearl has left for the ship

export const phase = d => { // under 3 breathing, to 4.4 diving, to 7.5 below, then up with a pearl
  const t = now() - trip.dive - d.shift;
  return t < 0 || given(d) > 0 ? 1 : t < 1.4 ? 3 + t : t < 4.6 ? 5 : 7.5 + t - 4.6;
};

export const drawDiver = (g, d, k) => {
  const p = phase(d), x = W * d.x, y = H * d.y - 10 * size;
  g.save(); g.translate(x, y); g.scale(size * 1.05, size * 1.05); sow(5000 + d.shift * 100 + k * 13);
  const bob = Math.sin(clock * 2 + d.shift) * 2;
  g.save(); g.beginPath(); g.rect(-70, -120, 140, 122); g.clip();
  const limb = (...l) => { pen(g, l, { width: 10, wob: .4, twice: false }); pen(g, l, { colour: ink.skin, width: 7, wob: .3, twice: false }); };
  if (p >= 3 && p < 4.4) { // feet last
    const down = ((p - 3) / 1.4) ** 2 * 62, kick = Math.sin(clock * 16) * 5;
    g.translate(0, down); limb([-5, 8], [-7, -14], [-9 - kick, -36], [-16 - kick, -42]); limb([5, 8], [6, -14], [8 + kick, -34], [15 + kick, -41]);
    crayon(g, [[-13, 14], [13, 14], [11, -6], [-11, -6]], ink[d.cloth], { gap: 4, width: 3.5 });
  } else if (p < 3 || p >= 7.5) {
    const found = p >= 7.5, rise = found ? Math.min(1, (p - 7.5) / .5) : 1;
    g.translate(0, (1 - rise) * 60 + bob);
    limb([-12, -8], [-27, -10], [-40, 1]);
    found ? limb([12, -8], [24, -22], [22, -44]) : limb([12, -8], [27, -10], [40, 1]);
    const body = curve([[-15, 10], [-15, -8], [0, -13], [15, -8], [15, 10]], false); fill(g, body, ink.skin); pen(g, body, { width: 2, wob: .6 });
    const head = ring(0, -24, 11.5, 14); fill(g, head, ink.skin); pen(g, head, { close: true, width: 2, wob: .5 });
    const line = night ? ink.paper : ink.ink;
    const hair = curve([[-12, -24], [-11, -35], [0, -39], [11, -35], [12, -24], [5, -31], [-5, -31]]); fill(g, hair, night ? ink.plum : ink.ink); fill(g, ring(0, -40, 4.5, 9), night ? ink.plum : ink.ink);
    [-4, 4].forEach(a => fill(g, ring(a, -24, 1.7, 7), line)); pen(g, [[-5, -19], [0, found ? -14 : -17], [5, -19]], { colour: line, width: 2, wob: .3 });
    if (found) {
      fill(g, ring(22, -54, 8.5, 14), '#fff'); crayon(g, ring(22, -54, 8.5, 14), ink.pink, { solid: false, gap: 5, width: 2.5, alpha: .5, tint: .15, slip: 1 }); pen(g, ring(22, -54, 8.5, 10), { close: true, colour: night ? ink.gold : ink.ink, width: 2, wob: .5 });
      for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28 + clock * .6; pen(g, [[22 + Math.cos(a) * 14, -54 + Math.sin(a) * 14], [22 + Math.cos(a) * 17, -54 + Math.sin(a) * 17], [22 + Math.cos(a) * 21, -54 + Math.sin(a) * 21]], { colour: ink.gold, width: 3, wob: .5, twice: false }); }
    }
  } else for (let i = 0; i < 5; i++) { const up = (clock * 1.1 + i * .37) % 1; pen(g, ring(Math.sin(i * 2.4) * 13, -up * 26, 2.5 + i % 3 * 1.4, 8), { close: true, colour: ink.teal, width: 2, wob: .4, alpha: 1 - up }); } // bubbles
  g.restore();
  [[34, 2], [46, 8]].forEach(([a, b], i) => pen(g, [[-a, b], [-a / 2, b + 4], [0, b + 2 + Math.sin(clock * 3 + i) * 2], [a / 2, b + 4], [a, b]], { colour: i ? ink.teal : ink.blue, width: 5, wob: .8, twice: false }));
  g.restore();
};
