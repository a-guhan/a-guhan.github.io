import { ink, night } from '../engine/stage.js';
import { crayon, curve, fill, pen, ring } from '../engine/hand.js';

// The seated tiger of the Chola royal seal, in profile. tiger.svg is the same drawing.
const TIGER = {
  tail: [[-27, 40], [-40, 36], [-45, 20], [-38, 6], [-44, -9], [-38, -20]],
  body: [[4, -38], [6, -48], [14, -42], [23, -43], [31, -36], [41, -32], [42, -25], [35, -21], [29, -19], [37, -14], [33, -8], [23, -8], [22, 2], [24, 16], [23, 34], [32, 40], [31, 46], [16, 46], [13, 36], [10, 22], [7, 34], [14, 41], [12, 46], [-22, 46], [-34, 36], [-36, 16], [-28, -4], [-14, -18], [-3, -28]],
  haunch: [[-18, 14], [-4, 14], [5, 26], [2, 40]],
  mouth: [[41, -25], [29, -22], [36, -14]],
  stripes: [[[-30, 2], [-25, -6], [-14, 6]], [[-35, 17], [-33, 9], [-20, 17]], [[-35, 32], [-36, 24], [-22, 28]], [[-20, -13], [-14, -18], [-6, -3]], [[-9, -23], [-3, -28], [4, -12]], [[23, 6], [23, 12], [11, 8]], [[24, 18], [24, 24], [13, 21]], [[-12, 22], [-8, 18], [-5, 30]], [[2, -33], [4, -38], [13, -30]], [[12, -43], [17, -43], [16, -34]]],
};

export const tiger = (g, x, y) => {
  const at = l => l.map(([a, b]) => [x + a * 1.08, y + b * 1.2]), line = night ? ink.paper : ink.ink;
  const tail = curve(at(TIGER.tail), false); pen(g, tail, { colour: line, width: 10, wob: .3, twice: false }); pen(g, tail, { colour: ink.gold, width: 6, wob: .3, twice: false });
  const body = curve(at(TIGER.body)); fill(g, body, ink.gold); crayon(g, body, ink.gold, { gap: 5, width: 4, slip: 1, tint: .5, solid: false });
  fill(g, at(TIGER.mouth), ink.red); pen(g, body, { colour: line, close: true, width: 2.6, wob: .5 });
  TIGER.stripes.forEach(l => fill(g, at(l), line));
  pen(g, curve(at(TIGER.haunch), false), { colour: line, width: 2.2, wob: .4 });
  const [ex, ey] = at([[24, -33]])[0]; fill(g, ring(ex, ey, 3.6, 9), '#fff'); fill(g, ring(ex + .8, ey, 1.9, 8), '#2b1d5e');
};
