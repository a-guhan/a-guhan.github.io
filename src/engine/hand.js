import { D, ink } from './stage.js';

// the hand: every line is redrawn a little differently
export let seed = 1;
export const sow = n => { seed = n; }; // the same seed always draws the same wobble

export const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export const near = n => (rnd() - .5) * 2 * n;

export const layer = (w, h, fine = D) => { const c = document.createElement('canvas'); c.width = w * fine; c.height = h * fine; const g = c.getContext('2d'); g.scale(fine, fine); g.lineCap = g.lineJoin = 'round'; return g; };

export const wipe = g => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); };

const trace = (g, pts, wob = 0, close = false) => { // a smooth line through shaky points
  const p = pts.map(([x, y]) => [x + near(wob), y + near(wob)]);
  if (close) p.push(p[0], p[1]);
  g.beginPath(); g.moveTo(...(close ? mid(p[0], p[1]) : p[0]));
  for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(...p[i], ...mid(p[i], p[i + 1]));
  if (!close) g.lineTo(...p.at(-1));
};

export const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

export const pen = (g, pts, { colour = ink.ink, width = 2, wob = 1.2, twice = true, close = false, alpha = 1 } = {}) => {
  g.strokeStyle = colour; g.globalAlpha = alpha;
  for (let i = 0; i < (twice ? 2 : 1); i++) { g.lineWidth = width * (i ? .5 : 1); trace(g, pts, wob * (i ? 1.8 : 1), close); g.stroke(); }
  g.globalAlpha = 1;
};

export const outline = (g, pts) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); };

export const crayon = (g, pts, colour, { angle = -.9, gap = 6, width = 4, alpha = .85, slip = 3, tint = .22, solid = true } = {}) => {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.hypot(x1 - x0, y1 - y0) / 2 + 6;
  g.save();
  if (solid) { outline(g, pts); g.fillStyle = ink.paper; g.fill(); }
  g.translate(near(slip), near(slip)); // colour never quite meets the line
  outline(g, pts); g.clip();
  g.globalCompositeOperation = ink.blend; g.fillStyle = g.strokeStyle = colour;
  g.globalAlpha = tint; g.fill(); g.globalAlpha = alpha;
  g.translate(cx, cy); g.rotate(angle);
  for (let y = -r; y < r; y += gap * (.75 + rnd() * .5)) { g.lineWidth = width * (.6 + rnd() * .7); trace(g, [[-r, y + near(2)], [-r / 3, y + near(2)], [r / 3, y + near(2)], [r, y + near(2)]]); g.stroke(); }
  g.restore();
};

export const ring = (x, y, r, n = 12, squash = 1) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * Math.PI * 2) * r, y + Math.sin(i / n * Math.PI * 2) * r * squash]);

export const curve = (pts, close = true) => { // a fuller, rounder line through a few points
  const n = pts.length, out = [], at = i => close ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; for (let t = 0; t < 1; t += .25) out.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
  if (!close) out.push(pts[n - 1]);
  return out;
};

export const fill = (g, pts, colour) => { outline(g, pts); g.fillStyle = colour; g.fill(); };

// the other ships; same origin, all heading right
export const shape = (g, pts, colour, opts = {}) => { crayon(g, pts, colour, { gap: 5.5, width: 4.5, slip: 1.5, ...opts }); pen(g, pts, { close: true, width: opts.line || 2.4, wob: .8 }); };

export const sharp = (g, pts, colour, opts = {}) => { crayon(g, pts, colour, { gap: 5.5, width: 4.5, slip: 1.5, ...opts }); pen(g, [...pts, pts[0]].flatMap(q => [q, q]), { width: opts.line || 2.4, wob: .6 }); };
