import { ink, night } from '../engine/stage.js';
import { curve, fill, mid, pen, ring } from '../engine/hand.js';

// the people, waist up, round (0, 0) at the belt; dress after each people's own art where it survives
const FOLK = {
  chola: { skin: '#a9602f', cloth: 'pink', bare: true }, arab: { skin: '#c98a5c', cloth: 'teal' },
  china: { skin: '#e6b58c', cloth: 'violet' }, srivijaya: { skin: '#b9763f', cloth: 'mint', bare: true },
};

export const person = (g, x, y, kind, t, { colour, plays, sings = false, big = 1.12, hail = false, stride, carry = false } = {}) => {
  const { skin, cloth, bare } = FOLK[kind], line = night ? '#f6efff' : '#2b1d5e', robe = ink[colour || cloth], dark = '#231634', stroke = (q, c, width) => pen(g, q, { colour: c, width, wob: .15, twice: false });
  const solid = (q, c, width = 1.6) => { fill(g, q, c); pen(g, q, { colour: line, close: true, width, wob: .3, twice: false }); };
  const limb = (...l) => { const q = l.length > 2 ? curve(l, false) : l; stroke(q, line, bare ? 7 : 10); stroke(q, bare ? skin : robe, bare ? 4.6 : 7.4); const e = q.at(-1); solid(ring(...e, 3.1, 9), skin, 1.3); };
  const sway = Math.sin(t * 2.2 + x) * 1.3, beat = Math.sin(t * 5) * 2.4; g.save(); g.translate(x, y + sway); g.scale(big, big);
  if (stride !== undefined) {
    for (const side of [-1, 1]) {
      const swing = side * stride, foot = [side * 6 + swing, 25 - Math.max(0, swing) * .35];
      stroke([[side * 6, 3], [side * 6 + swing * .45, 15], foot], line, 8);
      stroke([[side * 6, 4], [side * 6 + swing * .45, 15], foot], skin, 4.5);
      stroke([foot, [foot[0] + 5, foot[1]]], line, 3);
    }
    solid([[-13, 2], [13, 2], [12, 14], [-12, 14]], robe);
  }
  if (kind === 'arab') solid(curve([[5, -46], [15, -38], [17, -24], [11, -22], [8, -34]]), '#fffaf0'); // the turban's tail
  const body = curve([[-13, 8], [-13, -14], [-9, -24], [0, -26], [9, -24], [13, -14], [13, 8]]);
  solid(body, bare ? skin : robe, 2);
  if (bare) { solid([[-13, 0], [0, 2], [13, 0], [14, 10], [-14, 10]], robe); stroke([[-13, 1], [0, 3], [13, 1]], '#ffb31f', 2.6); }
  if (kind === 'chola') { solid([[-12, -20], [-6, -25], [13, -2], [9, 2]], '#fffaf0', 1.3); stroke([[-10, -19], [10, -1]], '#e8274b', 1.8); } // cloth over the shoulder
  if (kind === 'srivijaya') { stroke(curve([[-8, -23], [-5, -16], [0, -13.5], [5, -16], [8, -23]], false), line, 5); stroke(curve([[-8, -23], [-5, -16], [0, -13.5], [5, -16], [8, -23]], false), '#ffc441', 3); [-8, 0, 8].forEach(a => stroke([[a - 2.5, 6], [a, 3.5], [a + 2.5, 6]], '#e8274b', 1.6)); }
  if (kind === 'arab') { stroke([[-1, -25], [0, -12], [0, 0]], '#ffc441', 2.6); stroke([[-13, 0], [0, 2.5], [13, 0]], line, 7); stroke([[-12, 0], [0, 2.5], [12, 0]], '#ff6b2c', 4.6); [-11, 11].forEach(a => stroke([[a - 2.5, -15], [a, -14], [a + 2.5, -15]], '#ffc441', 2.6)); } // embroidered bands on the sleeves
  if (kind === 'china') { stroke(ring(0, -24.5, 6.5, 12, .5), '#fffaf0', 3); stroke([[5, -22], [8, -13], [9, 6]], line, 1.4); stroke([[-13, 0], [0, 2], [13, 0]], dark, 3.6); } // round collar, side fastening
  // head
  solid([[-3.5, -29], [3.5, -29], [4, -23], [-4, -23]], skin, 1.2);
  if (kind === 'chola') solid(ring(-7, -46.5, 5.2, 10), dark, 1.2); if (kind === 'srivijaya') { solid(curve([[-4.5, -45], [-5, -54], [0, -58], [5, -54], [4.5, -45]]), dark, 1.2); stroke([[-5, -49], [0, -48], [5, -49]], '#ffc441', 2.6); }
  const head = curve([[-9.5, -37], [-8.5, -45], [0, -48.5], [8.5, -45], [9.5, -37], [6, -29.5], [0, -27], [-6, -29.5]]); solid(head, skin, 1.9);
  if (kind === 'arab') fill(g, curve([[-9.2, -38], [-8, -30], [-4.5, -24], [0, -21.5], [4.5, -24], [8, -30], [9.2, -38], [5.5, -34.5], [0, -33.8], [-5.5, -34.5]]), dark);
  if (kind === 'chola') { fill(g, curve([[-9.3, -39], [-8.8, -45.5], [0, -49.5], [8.8, -45.5], [9.3, -39], [6, -44.3], [0, -45.4], [-6, -44.3]]), dark); [-42.9, -41.4].forEach(a => stroke([[-4, a], [0, a + .2], [4, a]], '#fff', 1)); stroke(curve([[-5, -32.2], [-2, -34], [0, -33.2], [2, -34], [5, -32.2]], false), dark, 1.9); } // ash on the brow
  if (kind === 'srivijaya') { solid(curve([[-10, -40.5], [-9.6, -45], [0, -49.5], [9.6, -45], [10, -40.5], [0, -44]]), '#e8274b', 1.4); [-5, 0, 5].forEach(a => fill(g, ring(a, -45.3 + Math.abs(a) * .12, .9, 7), '#ffc441')); }
  if (kind === 'arab') { solid(curve([[-11.5, -41], [-12.5, -48], [-5, -54.5], [5, -54.5], [12.5, -48], [11.5, -41], [0, -44]]), '#fffaf0'); [[[-11, -44], [0, -49], [8, -53]], [[-5, -43.5], [5, -47], [12, -49]], [[-11, -49], [-4, -52], [1, -54]]].forEach(q => stroke(q, '#00a9b8', 1.3)); }
  if (kind === 'china') { [[-1, -9], [1, 9]].forEach(([d]) => { stroke(curve([[d * 8, -43], [d * 14, -42], [d * 16.5, -36], [d * 15, -31]], false), line, 4.2); }); solid([[-9.6, -41.5], [-9.4, -48.5], [9.4, -48.5], [9.6, -41.5], [0, -43]], dark, 1.5); solid(curve([[-6.5, -48], [-6, -55.5], [0, -57], [6, -55.5], [6.5, -48]]), dark, 1.5); stroke([[-8.6, -44.6], [0, -45.800], [8.6, -44.6]], '#6f5f92', 1.1); stroke([[-4.3, -31.6], [-2.2, -33.4], [0, -33], [2.2, -33.4], [4.3, -31.6]], dark, 1.1); stroke([[0, -28], [.3, -25.5], [0, -23]], dark, 2); } // the soft black cap with two tails
  [-3.6, 3.6].forEach(a => { fill(g, ring(a, -37.8, 1.25, 8), dark); stroke([[a - 2.2, -40.4], [a, -41], [a + 2.2, -40.4]], dark, 1.1); }); stroke([[0, -37.5], [1.3, -35.2], [-.2, -34.8]], line, .9);
  stroke(curve([[-2.4, -30.9], [0, -29.800], [2.4, -30.9]], false), kind === 'arab' ? '#ffd9c2' : '#7c2f35', 1.3);
  if (sings) fill(g, ring(0, -30.6, 1.6 + Math.sin(t * 2.6) * .9, 9, 1.2), '#7c2f35');
  if (kind === 'chola' || kind === 'srivijaya') [-10, 10].forEach(a => { fill(g, ring(a, -32.5, 2.6, 9), '#ffc441'); pen(g, ring(a, -32.5, 2.6, 9), { colour: line, close: true, width: 1, wob: .1, twice: false }); });
  // arms, and whatever they hold
  const neck = (a, b, w) => { stroke([a, mid(a, b), b], line, w + 2.6); stroke([a, mid(a, b), b], '#c9792d', w); }, gourd = (x0, y0, rad, c, lean = 0, sy = 1) => { const q = ring(0, 0, rad, 14, sy).map(([a, b]) => [x0 + a * Math.cos(lean) - b * Math.sin(lean), y0 + a * Math.sin(lean) + b * Math.cos(lean)]); solid(q, c, 1.7); };
  if (plays === 'vina') { neck([-20, 1], [23, -24], 3.2); gourd(-14, 3, 8.5, '#ff9a3d'); gourd(19, -16, 6, '#ffc441'); stroke([[-17, -3], [2, -14], [22, -26]], '#fff', .9); limb([-12, -19], [-18, -10], [-5 + beat * .6, -8]); limb([12, -19], [19, -12], [12, -18]); }
  else if (plays === 'oud') { neck([2, -10], [23, -20], 4); neck([23, -20], [20, -28], 3); gourd(-6, -5, 12.5, '#e0913f', -.42, .78); fill(g, ring(-4, -6, 3, 10), line); stroke([[-13, -3], [4, -11], [23, -20.5]], '#fff', 1); limb([-12, -19], [-19, -9], [-8 + beat * .6, -4]); limb([12, -19], [20, -13], [17, -17]); }
  else if (plays === 'duff') { limb([12, -19], [20, -16], [15, -9]); gourd(5, -10, 11.5, '#fff3d6'); stroke(ring(5, -10, 9.5, 14), '#e8274b', 1.4); limb([-12, -19], [-17, -10], [-1 + beat, -11]); }
  else if (plays === 'qin') { const z = [[-25, -7], [22, -11], [27, -6], [-22, -1]]; solid(z, '#8f3b2a', 1.8); [0, 1, 2].forEach(i => stroke([[-22, -6 + i * 1.5], [2, -8 + i * 1.5], [24, -9.6 + i * 1.5]], '#ffe9b8', .8)); limb([-12, -19], [-18, -13], [-9 + beat, -7]); limb([12, -19], [18, -15], [12 - beat * .7, -9]); }
  else if (plays === 'flute') { stroke([[-7, -31], [8, -30], [28, -28.5]], line, 4.6); stroke([[-7, -31], [8, -30], [28, -28.5]], '#ffc441', 2.6); limb([-12, -19], [-5, -18], [9, -28]); limb([12, -19], [24, -20], [20, -27 + beat * .3]); }
  else if (plays === 'udukkai') { const z = [[-9, -18], [0, -11], [9, -18], [9, -2], [0, -9], [-9, -2]]; solid(z, '#e8274b', 1.8); [-9, 9].forEach(a => stroke([[a, -18], [a * 1.12, -10], [a, -2]], '#fff3d6', 4)); limb([-12, -19], [-19, -12], [-11 + beat * .7, -10]); limb([12, -19], [17, -12], [2, -10]); }
  else if (plays === 'mattalam') { solid(curve([[-19, -9], [-8, -15], [8, -15], [19, -9], [19, 3], [8, 8], [-8, 8], [-19, 3]]), '#c9622f', 1.8); [-19, 19].forEach(a => { stroke(ring(a, -3, 6.5, 10, 1.1).map(([x, y]) => [a + (x - a) * .5, y]), '#fff3d6', 4); }); [-8, 0, 8].forEach(a => stroke([[a, -14], [a + 2, -3], [a, 7]], '#ffe9b8', 1.2)); limb([-12, -19], [-24, -14], [-21 - beat * .5, -4]); limb([12, -19], [24, -14], [21 - beat * .5, -4]); }
  else if (carry) { limb([-12, -19], [-8, -8], [9, -9]); limb([12, -19], [16, -7], [23, -11]); }
  else { limb([-12, -19], [-17, -9], [-10, 0]); hail ? limb([12, -19], [21, -22], [21 + beat * .5, -35]) : limb([12, -19], [17, -9], [10, 0]); }
  if (bare) [-15.5, 15.5].forEach(a => plays || hail && a > 0 || stroke([[a - 3, -11], [a, -10.4], [a + 3, -11]], '#ffc441', 2)); // armlets
  g.restore();
};
