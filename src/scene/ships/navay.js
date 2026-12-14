import { ink, night } from '../../engine/stage.js';
import { crayon, outline, pen, ring, sow } from '../../engine/hand.js';
import { tiger } from '../tiger.js';
import { person } from '../people.js';

// the Chola ship, heading right; (0, 0) is the waterline amidships
const deck = x => -34 - 78 * Math.abs(x / 190) ** 3, keel = x => 28 - 128 * Math.abs(x / 190) ** 2.6;

const span = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; });

export const drawNavay = (g, k, t, rowing, lanka) => {
  const go = n => { sow(3000 + n * 101 + k * 17); };
  go(1); // ropes
  [[[8, -272], [192, -112]], [[8, -272], [-188, -112]], [[-92, -216], [-160, -80]], [[100, -206], [160, -82]]].forEach(([a, b]) => pen(g, [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 9], b], { width: 1, twice: false }));
  go(2); // cabin and crew
  const roof = [[-158, -72], [-150, -92], [-126, -101], [-104, -92], [-96, -66]];
  crayon(g, [[-148, -78], [-104, -78], [-104, -36], [-148, -46]], ink.plum, { gap: 5 }); crayon(g, roof, ink.gold, { angle: 1.2, gap: 5 }); pen(g, roof, { width: 2 });
  [[-74, 'teal'], [-28, 'pink'], [40, 'gold'], [82, 'mint'], [136, 'red']].forEach(([x, colour], i) => {
    person(g, x, deck(x) + 2, 'chola', t, { colour, plays: [, 'vina', , 'udukkai'][i], hail: i === 4 });
  });
  // masts, cloth, pennants
  const sideCloth = lanka ? ink.mint : ink.gold, mainCloth = lanka ? ink.teal : ink.red;
  [[-92, -216, 78, -200, -88, sideCloth, ink.pink, -.8], [100, -206, 74, -190, -84, sideCloth, ink.teal, .8], [8, -272, 112, -252, -84, mainCloth, ink.plum, -1]].forEach(([x, top, wide, y0, y1, colour, trim, angle], m) => {
    go(10 + m);
    pen(g, [[x, deck(x)], [x + 1, (top + deck(x)) / 2], [x, top]], { width: 4, wob: .8 });
    const puff = 15 + Math.sin(t * 1.3 + m * 1.4) * 5, a = x - wide / 2, b = x + wide / 2, tall = y1 - y0;
    const side = (s, f, v) => [s + Math.sin(v * Math.PI) * puff * f, y0 + tall * v];
    const l = [0, .2, .4, .6, .8, 1].map(v => side(a, .75, v)), r = [0, .2, .4, .6, .8, 1].map(v => side(b, 1.15, v));
    crayon(g, [...l, ...r.slice().reverse()], colour, { angle, gap: 6.5, width: 5 });
    [[0, .1], [.9, 1], ...(m < 2 ? [[.3, .42], [.6, .72]] : [])].forEach(([v, w]) => crayon(g, [side(a, .75, v), side(b, 1.15, v), side(b, 1.15, w), side(a, .75, w)], m === 2 ? ink.gold : trim, { angle: .15, gap: 4, width: 4, slip: 1.5 }));
    pen(g, l, { width: 2 }); pen(g, r, { width: 2.4 });
    pen(g, [[a - 9, y0 + 2], [x, y0 - 3], [b + 9, y0 + 1]], { width: 4 }); pen(g, [[a - 7, y1], [x, y1 + 4], [b + 7, y1]], { width: 3 });
    const flag = [0, 1, 2, 3, 4].map(i => [x - i * 10, top + 2 + Math.sin(i * 1.2 + t * 4 + m) * i * 1.1]);
    crayon(g, [...flag, ...flag.map(([p, q], i) => [p, q + 13 - i * 2.6]).reverse()], m === 2 ? ink.orange : ink.violet, { gap: 4, width: 3.5, slip: 1 }); pen(g, flag, { width: 1.8 });
    if (m === 2) tiger(g, 9 + puff * .95, -166);
  });
  go(20); // hull
  const rail = span(-190, 190, 22, deck), belly = span(190, -190, 22, keel), part = v => x => deck(x) + (keel(x) - deck(x)) * v;
  crayon(g, [...rail, ...belly], ink.orange, { angle: .12, gap: 6, width: 5 });
  crayon(g, [...span(-186, 186, 22, part(.55)), ...belly], ink.plum, { angle: -.5, gap: 6, width: 5, solid: false });
  crayon(g, [...rail, ...span(190, -190, 22, part(.16))], ink.gold, { angle: .1, gap: 4, width: 4, slip: 1 });
  [.17, .42, .68].forEach(v => pen(g, span(-178, 178, 12, part(v)), { width: 1.4, twice: false }));
  pen(g, rail, { width: 3 }); pen(g, belly, { width: 3 });
  go(24);
  for (let i = 0; i < 8; i++) { const x = -112 + i * 29, y = part(.36)(x); crayon(g, ring(x, y, 10, 14), [ink.teal, ink.pink, ink.mint][i % 3], { gap: 4, width: 4, slip: 1, tint: .5 }); pen(g, ring(x, y, 10, 9), { close: true, width: 1.8, wob: .8 }); pen(g, ring(x, y, 3, 6), { close: true, width: 1.5, wob: .4 }); }
  go(26); // the painted eye
  const ex = 141, ey = part(.45)(141), lid = [[ex - 15, ey + 4], [ex - 5, ey - 7], [ex + 7, ey - 8], [ex + 17, ey - 5], [ex + 7, ey + 4], [ex - 5, ey + 8]];
  outline(g, lid); g.fillStyle = night ? ink.ink : ink.paper; g.fill(); pen(g, lid, { close: true, width: 2, wob: .6 });
  g.fillStyle = night ? ink.paper : ink.ink; g.beginPath(); g.arc(ex + 2, ey - 1, 4.5, 0, 7); g.fill();
  go(28); // carved prow, curled stern
  const bird = [[182, -100], [190, -124], [198, -146], [214, -160], [232, -157], [240, -148], [258, -142], [240, -138], [226, -136], [214, -124], [204, -104], [192, -94]];
  crayon(g, bird, ink.gold, { gap: 5, width: 4, slip: 1.5, tint: .4 }); pen(g, bird, { close: true, width: 2.4, wob: .8 });
  g.fillStyle = ink.ink; g.beginPath(); g.arc(229, -149, 2.8, 0, 7); g.fill();
  [[[206, -156], [198, -172], [186, -176]], [[213, -160], [209, -178], [199, -186]], [[221, -160], [221, -178], [214, -190]]].forEach((l, i) => pen(g, l, { colour: [ink.teal, ink.red, ink.violet][i], width: 3.5 }));
  const curl = Array.from({ length: 16 }, (_, i) => { const a = .9 + i * .52, r = 27 - i * 1.55; return [-190 + Math.cos(a) * r + 2, -132 + Math.sin(a) * r]; });
  pen(g, [[-176, -92], ...curl], { colour: ink.gold, width: 8, twice: false }); pen(g, [[-176, -92], ...curl], { width: 2 });
  go(30); // oars, pulling together
  const pull = Math.sin(t * 2.6) * 13 * rowing, lift = Math.max(0, Math.cos(t * 2.6)) * 7 * rowing;
  for (let i = 0; i < 9; i++) { const x = -112 + i * 27, y = part(.7)(x); pen(g, [[x, y], [x - 8 - pull * .5, y + 17 - lift * .5], [x - 16 - pull, y + 33 - lift]], { width: 2.6, wob: .8 }); pen(g, [[x - 13 - pull * .8, y + 27 - lift], [x - 18 - pull, y + 37 - lift]], { colour: i % 2 ? ink.red : ink.teal, width: 6, twice: false }); }
};
