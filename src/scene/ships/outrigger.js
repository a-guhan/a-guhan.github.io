import { ink } from '../../engine/stage.js';
import { crayon, curve, pen, shape, sharp, sow } from '../../engine/hand.js';
import { person } from '../people.js';
import { mast, streamer } from './rigging.js';

export const drawOutrigger = (g, k, t) => { // Srivijaya: after the ships carved at Borobudur, with outrigger and canted sails
  const go = n => { sow(10000 + n * 101 + k * 17); }, puff = Math.sin(t * 1.3) * 4;
  go(1); [[-62, -190], [62, -214]].forEach(([x, y]) => { mast(g, x - 15, -40, x, y); mast(g, x + 15, -40, x, y); });
  [[-62, -186, 112, 104, ink.mint, ink.violet], [62, -212, 120, 122, ink.gold, ink.red]].forEach(([x, y, wide, tall, colour, trim], m) => { // long sails slung aslant
    go(2 + m); const q = [[x - wide * .58, y + 34], [x + wide * .42, y - 18], [x + wide * .52 + puff, y + tall - 40], [x - wide * .46 + puff, y + tall + 10]], at = (u, v) => { const a = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u], b = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u]; return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v + Math.sin(v * 3.14) * Math.sin(u * 3.14) * 6]; };
    crayon(g, q, colour, { angle: -.5, gap: 6.5, width: 5 }); for (let i = 1; i < 6; i++) pen(g, [at(i / 6, .04), at(i / 6, .5), at(i / 6, .96)], { colour: trim, width: 4.5, wob: .6, twice: false });
    [[0, 0, 1, 0], [0, 1, 1, 1]].forEach(([a, b, c, d]) => pen(g, [at(a - .06, b), at(.5, b), at(c + .06, d)], { width: 5, wob: .6 })); [0, 1].forEach(u => pen(g, [at(u, 0), at(u, .5), at(u, 1)], { width: 2 }));
  }); streamer(g, 62, -232, t, ink.pink);
  go(5); shape(g, curve([[-46, -62], [-34, -80], [0, -88], [34, -80], [46, -62]]), ink.orange, { angle: 1.2 }); sharp(g, [[-36, -62], [36, -62], [36, -38], [-36, -38]], ink.gold, { gap: 5 });
  person(g, -100, -46, 'srivijaya', t, { colour: 'violet' }); person(g, 82, -42, 'srivijaya', t, { plays: 'flute', colour: 'teal' }); person(g, 132, -52, 'srivijaya', t, { colour: 'pink', hail: true });
  go(6); const rail = curve([[-206, -108], [-150, -56], [-60, -38], [60, -38], [150, -56], [206, -112]], false), hull = [...rail, ...curve([[206, -112], [150, -22], [80, 12], [-80, 12], [-150, -22], [-206, -108]], false)];
  crayon(g, hull, ink.red, { angle: .1, gap: 6, width: 5 }); pen(g, hull, { close: true, width: 2.8, wob: .6 }); for (let x = -132; x <= 132; x += 22) pen(g, [[x, -34 - Math.abs(x) * .05], [x + 4, -26], [x, -16]], { colour: ink.gold, width: 4, wob: .6, twice: false });
  [-96, -32, 32, 96].forEach(x => pen(g, [[x, -22], [x - 7, -4], [x - 12, 17]], { width: 4, wob: .6 })); [[15, ink.gold], [22, ink.orange]].forEach(([y, colour]) => { const f = [[-152, y - 5], [-90, y], [0, y + 2], [90, y], [156, y - 7]]; pen(g, f, { width: 9, wob: .4, twice: false }); pen(g, f, { colour, width: 5.5, wob: .4, twice: false }); });
  [[206, -112, 1], [-206, -108, -1]].forEach(([x, y, d]) => shape(g, curve([[x - d * 8, y + 10], [x - d * 4, y - 16], [x + d * 10, y - 30], [x + d * 6, y - 10], [x + d * 4, y + 4]]), ink.gold, { gap: 4, slip: .8 }));
};
