import { ink } from '../../engine/stage.js';
import { crayon, curve, fill, pen, ring, shape, sow } from '../../engine/hand.js';
import { person } from '../people.js';
import { mast, streamer } from './rigging.js';

export const drawDhow = (g, k, t) => { // Arab: sewn planks, raked bow, great lateen sails, and horses on deck
  const go = n => { sow(8000 + n * 101 + k * 17); }, puff = 10 + Math.sin(t * 1.3) * 5;
  go(1); mast(g, -2, -36, 12, -196, 5); mast(g, -108, -50, -100, -150);
  const lateen = (tack, peak, clew, colour, stripe) => {
    const belly = [(peak[0] + clew[0]) / 2 - puff, (peak[1] + clew[1]) / 2], foot = [(tack[0] + clew[0]) / 2, (tack[1] + clew[1]) / 2 + puff * .6], at = (a, b, v) => [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v];
    const cloth = [tack, at(tack, peak, .5), peak, at(peak, belly, .6), belly, at(belly, clew, .5), clew, foot];
    crayon(g, cloth, colour, { angle: -1.1, gap: 7, width: 5 }); [.3, .58].forEach(v => pen(g, [at(tack, clew, v), at(at(tack, peak, v), at(tack, clew, v), .5), at(tack, peak, v)], { colour: stripe, width: 6, wob: .8, twice: false }));
    pen(g, [peak, belly, clew], { width: 2.4 }); pen(g, [clew, foot, tack], { width: 2.2 });
    pen(g, [at(peak, tack, -.06), at(peak, tack, .5), at(peak, tack, 1.06)], { width: 5, wob: .6 });
  };
  go(2); lateen([-62, -70], [-152, -190], [-166, -82], ink.paper, ink.teal); lateen([112, -74], [-62, -268], [-84, -70], ink.paper, ink.red); streamer(g, -62, -270, t, ink.mint);
  go(4); [[34, ink.plum], [72, ink.orange]].forEach(([x, colour], i) => { // horses
    const y = -42 + Math.sin(t * 1.8 + i * 2) * 1.5, h = curve([[x - 12, y + 12], [x - 10, y - 14], [x - 2, y - 33], [x + 5, y - 41], [x + 9, y - 36], [x + 23, y - 23], [x + 20, y - 16], [x + 9, y - 20], [x + 9, y + 12]]);
    shape(g, h, colour, { tint: .5, gap: 4.5 }); pen(g, [[x + 3, y - 40], [x - 6, y - 28], [x - 12, y - 8]], { width: 4, wob: 1.2 }); fill(g, ring(x + 10, y - 29, 1.8, 7), ink.ink);
  });
  go(5); person(g, -26, -38, 'arab', t, { plays: 'oud', colour: 'teal' }); person(g, -76, -42, 'arab', t, { plays: 'duff', colour: 'violet' }); person(g, 126, -52, 'arab', t, { colour: 'pink', hail: true }); person(g, -132, -58, 'arab', t, { colour: 'mint' });
  go(6); const hull = [...curve([[-168, -78], [-120, -50], [-40, -36], [50, -36], [130, -54], [204, -104]], false), ...curve([[204, -104], [150, -34], [104, 8], [40, 24], [-70, 24], [-140, 2], [-168, -78]], false)];
  crayon(g, hull, ink.teal, { angle: .1, gap: 6, width: 5 }); pen(g, hull, { close: true, width: 2.8, wob: .6 });
  [[[-158, -54], [-60, -20], [50, -20], [172, -66]], [[-148, -26], [-60, -2], [50, -2], [136, -26]]].forEach(q => { const l = curve(q, false); pen(g, l, { width: 1.4, twice: false }); l.forEach(([x, y], i) => i % 1 === 0 && pen(g, [[x - 3, y - 4], [x, y], [x + 3, y + 4]], { colour: ink.gold, width: 2, wob: .4, twice: false })); }); // rope stitches
  pen(g, curve([[-168, -78], [-120, -50], [-40, -36], [50, -36], [130, -54], [204, -104]], false), { colour: ink.orange, width: 6, twice: false }); pen(g, [[-166, -72], [-176, -30], [-164, 18]], { width: 6, wob: .6 });
};
