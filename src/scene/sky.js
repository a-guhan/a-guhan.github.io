import { H, W, horizon, ink, night, size } from '../engine/stage.js';
import { crayon, fill, near, pen, ring, rnd, seed, sow } from '../engine/hand.js';
import { drawCoast } from './coast.js';

// sky, sun, islands
export const drawBack = (g, k) => {
  const u = size;
  g.globalCompositeOperation = ink.blend;
  const sky = [ink.pink, ink.gold, ink.lilac, ink.pink, ink.orange, ink.lilac];
  for (let i = 0; i < 64; i++) { // loose slanting strokes
    sow(500 + i * 37); const x = rnd() * W * 1.02, y = H * .05 + rnd() * (horizon - H * .12), l = (50 + rnd() * 120) * u;
    if (x < W * .37 && y < H * .46 || x + l > W * .97 || y - l * .3 < 12 || y < H * .31) continue; // keep clear of the word and the edges
    sow(seed + k * 11);
    pen(g, [[x, y], [x + l * .5, y - l * .13], [x + l, y - l * .3]], { colour: sky[i % 6], width: (6 + i % 5 * 2) * u, alpha: night ? .22 : .3, wob: 2, twice: false });
  }
  g.globalCompositeOperation = 'source-over';
  const sx = W * .47, sy = horizon - 52 * u, sr = 82 * u;
  if (night) { drawNight(g, k, sx, sy); } else {
  g.save(); g.beginPath(); g.rect(0, 0, W, horizon + 2); g.clip(); // setting behind the land: this is the east coast, seen from the sea
  sow(40 + k); crayon(g, ring(sx, sy, sr, 30), ink.orange, { angle: .5, gap: 9 * u, width: 7 * u, tint: .3 });
  sow(60 + k); crayon(g, ring(sx, sy, sr, 30), ink.gold, { angle: -.7, gap: 13 * u, width: 6 * u, solid: false, tint: .12 });
  pen(g, ring(sx, sy, sr + 3, 16), { colour: ink.red, width: 2.5, close: true, wob: 2 }); g.restore();
  for (let i = 0; i < 13; i++) { const a = Math.PI * (1 + i / 12), r = sr + (20 + (i % 2) * 8) * u, e = r + (22 + (i % 3) * 12) * u; pen(g, [[sx + Math.cos(a) * r, sy + Math.sin(a) * r], [sx + Math.cos(a) * e, sy + Math.sin(a) * e]], { colour: i % 2 ? ink.gold : ink.red, width: 3.5 * u, wob: 1.5 }); }
  }
  drawCoast(g, k);
  [[.36, .4], [.4, .45], [.63, .38]].forEach(([x, y], i) => { const a = W * x, b = H * y, s = (11 + i * 2) * u; pen(g, [[a - s, b - s * .4], [a - s * .4, b - s * .6], [a, b], [a + s * .5, b - s * .7], [a + s, b - s * .5]], { width: 2 }); });
};

const drawNight = (g, k, x, y) => {
  for (let i = 0; i < 90; i++) { // stars, some of them crosses
    sow(300 + i * 7); const a = W * (.02 + rnd() * .96), b = H * .03 + rnd() * (horizon - H * .12), q = (1 + rnd() * 2.2) * size, tone = [ink.ink, ink.gold, ink.lilac, ink.ink][i % 4];
    sow(seed + k * 5); if (i % 5) fill(g, ring(a + near(.4), b + near(.4), q * .6, 6), tone); else { pen(g, [[a - q * 2, b], [a, b], [a + q * 2, b]], { colour: tone, width: 1.4, twice: false, wob: .5 }); pen(g, [[a, b - q * 2], [a, b], [a, b + q * 2]], { colour: tone, width: 1.4, twice: false, wob: .5 }); }
  }
  y -= 22 * size; const q = 44 * size, halo = g.createRadialGradient(x, y, q, x, y, q * 3.4); halo.addColorStop(0, '#c9b2ff4d'); halo.addColorStop(1, '#8d74e800');
  g.fillStyle = halo; g.beginPath(); g.arc(x, y, q * 3.4, 0, 7); g.fill();
  sow(40 + k); fill(g, ring(x, y, q, 30), '#fbeec2'); crayon(g, ring(x, y, q, 30), ink.gold, { solid: false, gap: 8 * size, width: 4 * size, alpha: .35, tint: .05 });
  pen(g, ring(x, y, q + 2, 16), { close: true, width: 2.2, wob: 1.2 });
};
