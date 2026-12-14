import { ink, night } from '../../engine/stage.js';
import { crayon, curve, fill, mid, pen, ring, shape, sharp, sow } from '../../engine/hand.js';
import { person } from '../people.js';
import { mast, streamer } from './rigging.js';

export const drawJunk = (g, k, t) => { // Song China: square ends, high stern, battened sails
  const go = n => { sow(9000 + n * 101 + k * 17); }, sway = Math.sin(t * 1.2) * 4;
  go(1); [[-96, -62, -104, -196], [4, -44, 4, -276], [108, -52, 116, -198]].forEach(m => mast(g, ...m, 4.5));
  [[-100, -186, 76, 108, ink.orange], [4, -262, 118, 198, ink.red], [112, -188, 74, 118, ink.orange]].forEach(([x, y, wide, tall, colour], m) => {
    go(3 + m); const row = v => [[x - wide * (.36 + v * .12) + sway * .4, y + tall * v + 16 * (1 - v)], [x + wide * (.42 + Math.sin(v * 3.1) * .13) + sway, y + tall * v - 10 * (1 - v)]], n = 6;
    crayon(g, [...Array.from({ length: n + 1 }, (_, i) => row(i / n)[0]), ...Array.from({ length: n + 1 }, (_, i) => row(1 - i / n)[1])], colour, { angle: .2, gap: 6, width: 5 });
    for (let i = 0; i <= n; i++) { const [a, b] = row(i / n); pen(g, [a, mid(a, b), b], { width: i % n ? 2.2 : 4, wob: .7, twice: false }); }
    pen(g, Array.from({ length: n + 1 }, (_, i) => row(i / n)[0]), { width: 2 }); pen(g, Array.from({ length: n + 1 }, (_, i) => row(i / n)[1]), { width: 2 });
  }); streamer(g, 4, -278, t, ink.gold);
  go(8); sharp(g, [[-170, -84], [-116, -70], [-116, -104], [-170, -116]], ink.gold, { gap: 5 }); shape(g, curve([[-184, -112], [-172, -122], [-142, -124], [-112, -114], [-104, -98], [-142, -112]]), ink.teal, { gap: 4 });
  [-62, 62].forEach((x, i) => { const a = Math.sin(t * 2 + i) * 3; pen(g, [[x, -92], [x + a * .5, -84], [x + a, -78]], { width: 1.6 }); shape(g, ring(x + a, -70, 8, 12, 1.1), ink.red, { tint: .7, gap: 3, slip: .5, line: 1.8 }); });
  go(9); person(g, -66, -44, 'china', t, { plays: 'flute', colour: 'teal' }); person(g, 14, -37, 'china', t, { plays: 'qin', colour: 'violet' }); person(g, 98, -44, 'china', t, { colour: 'red', hail: true });
  [-28, 60].forEach(x => { const jar = curve([[x - 4, -60], [x + 4, -60], [x + 9, -48], [x + 5, -36], [x - 5, -36], [x - 9, -48]]); fill(g, jar, '#fff'); pen(g, jar, { close: true, width: 1.8, wob: .4, colour: night ? ink.blue : ink.ink }); pen(g, [[x - 7, -49], [x, -45], [x + 7, -49]], { colour: ink.blue, width: 3, wob: .4 }); }); // blue-green glazed jars
  go(10); const rail = curve([[-186, -96], [-120, -62], [0, -40], [110, -46], [184, -74]], false), hull = [...rail, [170, -18], [120, 18], [-110, 24], [-168, -6]];
  crayon(g, hull, ink.plum, { angle: .08, gap: 6, width: 5 }); crayon(g, [...rail, [180, -56], [110, -28], [0, -22], [-120, -42], [-180, -74]], ink.gold, { gap: 4.5, slip: 1 });
  pen(g, [...hull, hull[0]], { width: 2.8, wob: .6 }); [[-176, -50, 20], [-170, -24, 36]].forEach(([x, y, d]) => pen(g, curve([[x, y], [-60, y + d * .8], [60, y + d * .8], [174, y + d * .2]], false), { width: 1.4, twice: false }));
  fill(g, ring(148, -38, 10, 12), '#fff'); pen(g, ring(148, -38, 10, 10), { close: true, width: 2, wob: .4 }); fill(g, ring(150, -38, 4.5, 9), '#2b1d5e'); pen(g, [[-176, -56], [-192, -20], [-184, 20]], { width: 8, wob: .6 });
};
