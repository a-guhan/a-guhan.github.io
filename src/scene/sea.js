import { H, W, horizon, ink, size } from '../engine/stage.js';
import { pen, rnd, seed, sow } from '../engine/hand.js';

// water, in long crayon strokes
export const drawSea = (g, from, to, k, t) => {
  const tones = [ink.blue, ink.teal, ink.blue, ink.violet, ink.teal, ink.mint, ink.blue];
  g.save(); g.globalCompositeOperation = ink.blend;
  let y = horizon + 3;
  for (let row = 0; y < H - 14; row++) {
    const deep = (y - horizon) / (H - horizon);
    if (y >= from && y < to) {
      sow(900 + row * 71);
      const frayed = deep * .05 + .015; let x = W * (.012 + frayed * rnd() * 1.6);
      const stop = W * (.988 - frayed * rnd() * 1.6), way = row % 2 ? 1 : -1;
      for (let n = 0; x < stop; n++) {
        const long = (70 + rnd() * 230) * (.6 + deep) * size, colour = tones[Math.floor(rnd() * 7)], w = (2.5 + deep * 5 + rnd() * 3) * size, jump = (6 + rnd() * 26) * size;
        const glow = Math.abs(x + long / 2 - W * .47) < (95 - deep * 30) * size && rnd() < .6, pts = [];
        const end = Math.min(x + long, stop);
        for (let a = x; a < end + 12; a += 14) pts.push([Math.min(a, end), y + Math.sin(a / (26 + deep * 22) + t * way * 1.5 + row * 1.7) * (1 + deep * 5.5) * size]);
        const keep = seed; sow(seed + k * 13);
        if (pts.length > 2) pen(g, pts, { colour: glow ? (n % 2 ? ink.orange : ink.pink) : colour, width: w, wob: .7, twice: false, alpha: .82 });
        sow(keep); x = end + jump;
      }
    }
    y += (6.5 + deep * 11) * Math.max(size, .7);
  }
  g.restore();
};
