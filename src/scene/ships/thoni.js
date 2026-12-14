import { ink } from '../../engine/stage.js';
import { crayon, curve, pen, shape, sow } from '../../engine/hand.js';
import { tiger } from '../tiger.js';
import { person } from '../people.js';
import { mast, streamer } from './rigging.js';

export const drawThoni = (g, k, t, rowing) => { // the Cholas' coastal carrier: one sail, one steersman, sacks of rice
  const go = n => { sow(11000 + n * 101 + k * 17); }, puff = 10 + Math.sin(t * 1.4) * 4; g.save(); g.translate(0, 4); g.scale(.82, .82);
  go(1); mast(g, 12, -30, 12, -206, 4.5); const l = [0, .25, .5, .75, 1].map(v => [-42 + Math.sin(v * 3.14) * puff * .7, -192 + v * 122]), q = [1, .75, .5, .25, 0].map(v => [66 + Math.sin(v * 3.14) * puff * 1.2, -192 + v * 122]);
  crayon(g, [...l, ...q], ink.paper, { gap: 7 }); crayon(g, [...l, ...q], ink.gold, { gap: 11, width: 4, solid: false, tint: .12 }); [.2, .8].forEach(v => pen(g, [[-40 + Math.sin(v * 3.14) * puff * .7, -192 + v * 122], [12, -190 + v * 122], [66 + Math.sin(v * 3.14) * puff * 1.2, -192 + v * 122]], { colour: ink.red, width: 8, twice: false }));
  pen(g, l, { width: 2.2 }); pen(g, q, { width: 2.2 }); pen(g, [[-50, -192], [12, -196], [74, -192]], { width: 4.5 }); pen(g, [[-48, -70], [12, -67], [72, -70]], { width: 3 }); streamer(g, 12, -208, t, ink.orange);
  g.save(); g.translate(14 + puff * .9, -131); g.scale(.62, .62); tiger(g, 0, 0); g.restore();
  go(3); [[-72, -34], [-50, -34], [-61, -50], [46, -34], [68, -34], [57, -50]].forEach(([x, y], i) => shape(g, curve([[x - 12, y + 7], [x - 10, y - 7], [x, y - 11], [x + 10, y - 7], [x + 12, y + 7]]), i % 2 ? ink.gold : ink.paper, { gap: 4, line: 1.8, slip: .6 }));
  person(g, -110, -42, 'chola', t, { colour: 'teal', big: 1.3 }); person(g, 104, -38, 'chola', t, { colour: 'pink', plays: 'udukkai', big: 1.3 }); const pull = Math.sin(t * 2) * 9 * rowing; pen(g, [[-102, -56], [-128, -20], [-150 - pull, 34]], { width: 4.5, wob: .6 });
  go(5); const rail = curve([[-166, -74], [-110, -40], [0, -24], [110, -40], [166, -74]], false), hull = [...rail, ...curve([[166, -74], [116, 2], [50, 24], [-50, 24], [-116, 2], [-166, -74]], false)];
  crayon(g, hull, ink.orange, { angle: .1, gap: 6, width: 5 }); pen(g, hull, { close: true, width: 2.8, wob: .6 }); pen(g, rail, { colour: ink.teal, width: 5, twice: false }); pen(g, curve([[-142, -42], [-60, -4], [60, -4], [142, -42]], false), { width: 1.5, twice: false });
  g.restore();
};
