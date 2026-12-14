import { ink, night } from '../engine/stage.js';
import { crayon, curve, fill, pen, ring, sow } from '../engine/hand.js';

// The king, after Chola bronzes: tiered crown, heavy earrings, sacred ash, pearls and thread, pleated silk,
// a sword at his side and the white parasol of state. He turns his head to follow the ship. (0, 0) is at his feet.
export const KING = .725; // where he stands, as a share of the width

export const drawKing = (g, k, t, look, wave) => {
  sow(1200 + k * 7);
  const line = night ? ink.paper : ink.ink, pearl = '#fffaf0';
  const gold = (pts, width, close) => { pen(g, pts, { colour: line, width: width + 1.8, wob: .2, twice: false, close }); pen(g, pts, { colour: ink.gold, width, wob: .2, twice: false, close }); };
  const beads = (pts, size, colour) => pts.forEach(([x, y]) => { fill(g, ring(x, y, size + .7, 8), line); fill(g, ring(x, y, size, 8), colour); });
  pen(g, [[27, 0], [26, -70], [27, -136]], { width: 3, wob: .5 }); // parasol
  const shade = curve([[-13, -131], [-3, -147], [27, -158], [57, -147], [67, -131], [47, -135], [27, -131], [7, -135]]);
  fill(g, shade, pearl); crayon(g, shade, ink.gold, { gap: 9, width: 3, slip: 1, tint: .08, alpha: .55, solid: false }); pen(g, shade, { close: true, width: 2.2, colour: night ? ink.ink : line });
  for (let x = -9; x <= 63; x += 9) beads([[x, -126 + Math.abs(x - 27) * -.02]], 1.9, ink.gold);
  beads([[27, -162]], 3, ink.gold);
  pen(g, [[19, -50], [27, -28], [32, -5]], { colour: line, width: 6, wob: .2, twice: false }); pen(g, [[19, -50], [27, -28], [32, -5]], { colour: ink.plum, width: 3.4, wob: .2, twice: false }); // scabbard
  fill(g, curve([[-12, -101], [12, -101], [17, -84], [14, -72], [-14, -72], [-17, -84]]), night ? ink.plum : line); // long hair behind
  // silk, gathered into a fan of pleats
  [-8, 8].forEach(x => { fill(g, ring(x, -3, 5.5, 9, .6), ink.skin); gold([[x - 5, -8], [x, -6.5], [x + 5, -8]], 2.4); });
  const cloth = curve([[-13, -51], [13, -51], [17, -32], [16, -10], [4, -13], [0, -5], [-4, -13], [-16, -10], [-17, -32]]);
  crayon(g, cloth, ink.red, { gap: 4.5, width: 4, slip: 1, tint: .5 }); pen(g, cloth, { close: true, width: 2.2, wob: .5 });
  [[-15, -20, -5, -22], [5, -22, 15, -20], [-16, -33, -5, -35], [5, -35, 16, -33]].forEach(([a, b, c, d]) => pen(g, [[a, b], [(a + c) / 2, b + 2], [c, d]], { colour: ink.gold, width: 2.2, wob: .3, twice: false }));
  [-3.4, 0, 3.4].forEach(x => pen(g, [[x * .6, -49], [x, -28], [x * 1.3, -9]], { colour: x ? ink.gold : ink.ink, width: x ? 2.4 : 1.4, wob: .3, twice: false }));
  [[-12, -50, -20, -24], [12, -50, 19, -26]].forEach(([a, b, c, d]) => { pen(g, [[a, b], [(a + c) / 2 - 1, (b + d) / 2], [c, d]], { colour: line, width: 6.4, wob: .3, twice: false }); pen(g, [[a, b], [(a + c) / 2 - 1, (b + d) / 2], [c, d]], { colour: ink.teal, width: 4.2, wob: .3, twice: false }); }); // sash ends
  const arm = (...q) => { pen(g, q, { colour: line, width: 10.5, wob: .2, twice: false }); pen(g, q, { colour: ink.skin, width: 7.4, wob: .2, twice: false }); };
  const band = (x, y, a) => gold([[x - Math.cos(a) * 4.5, y - Math.sin(a) * 4.5], [x, y], [x + Math.cos(a) * 4.5, y + Math.sin(a) * 4.5]], 2.6);
  arm([15, -77], [24, -64], [18, -52]); band(19.5, -71, .7); band(20, -55, .3); gold([[13, -54], [18, -52], [24, -50]], 3); // hand on the hilt
  const sway = Math.sin(t * 3.2) * 4 * wave;
  if (wave) { arm([-15, -77], [-27, -82], [-30 + sway, -104]); band(-22, -80, 1.5); band(-29.5 + sway * .7, -97, .1); const palm = curve([[-35, -106], [-34.5, -113], [-30, -115], [-25.5, -113], [-25, -106], [-30, -102]].map(([x, y]) => [x + sway * 1.1, y])); fill(g, palm, ink.skin); pen(g, palm, { colour: line, close: true, width: 1.8, wob: .2 });
    [-33.6, -31.2, -28.800, -26.400].forEach((x, i) => { const f = [[x + sway * 1.1, -111], [x + sway * 1.2, -116 - (i % 3 ? 2 : 0)], [x + sway * 1.3, -119 - (i % 3 ? 2 : 0)]]; pen(g, f, { colour: line, width: 4, wob: .1, twice: false }); pen(g, f, { colour: ink.skin, width: 2.2, wob: .1, twice: false }); }); }
  else { arm([-15, -77], [-25, -65], [-15, -53]); band(-20, -71, -.7); band(-18.5, -57, -.6); }
  const chest = curve([[-18, -80], [-8, -84], [8, -84], [18, -80], [15, -64], [12, -50], [-12, -50], [-15, -64]]);
  fill(g, chest, ink.skin); pen(g, chest, { colour: line, close: true, width: 2.2, wob: .5 });
  pen(g, [[-13, -81], [-3, -66], [9, -51]], { colour: pearl, width: 2, wob: .3, twice: false }); // sacred thread
  gold([[-9, -83], [0, -77], [9, -83]], 3); gold([[-12, -82], [0, -70], [12, -82]], 2.6); beads([[0, -69]], 2.8, ink.red); // necklaces
  beads([[-13, -77], [-11, -71], [-7.5, -65.5], [-3, -62], [3, -62], [7.5, -65.5], [11, -71], [13, -77]], 1.5, pearl);
  gold([[-12, -51], [0, -49], [12, -51]], 5); beads([[0, -50]], 3.4, ink.red); [-7, 7].forEach(x => beads([[x, -50.5]], 1.5, ink.teal));
  const hx = look * 1.6, face = curve([[-11, -101], [11, -101], [11.5, -93], [7, -84], [0, -81], [-7, -84], [-11.5, -93]]);
  fill(g, [[-5, -86], [5, -86], [6, -80], [-6, -80]], ink.skin); fill(g, face, ink.skin); pen(g, face, { colour: line, close: true, width: 2, wob: .4 });
  [-12.5, 12.5].forEach(x => { gold(ring(x, -88, 3.6, 8), 2.2, true); beads([[x, -82.5]], 1.8, ink.red); }); // earrings
  [-1.9, 0, 1.9].forEach(d => pen(g, [[hx - 6, -99 + d], [hx, -99.4 + d], [hx + 6, -99 + d]], { colour: pearl, width: 1.1, wob: .1, twice: false })); beads([[hx, -98.6]], 1.1, ink.red); // sacred ash
  [-1, 1].forEach(e => { fill(g, ring(hx + e * 4.6, -93.6, 2.7, 9, .72), pearl); fill(g, ring(hx + e * 4.6 + look * 1.1, -93.6, 1.4, 7), '#22183f'); pen(g, [[hx + e * 1.8, -96.2], [hx + e * 4.6, -97.2], [hx + e * 8, -96]], { colour: line, width: 1.5, wob: .1, twice: false });
    fill(g, curve([[hx, -88.8], [hx + e * 4, -89], [hx + e * 9.5, -92], [hx + e * 8, -88], [hx + e * 3.5, -86.4]]), line); }); // a fine moustache
  pen(g, [[hx, -94], [hx + look * .8 + 1.3, -90.6], [hx - 1, -90]], { colour: line, width: 1.1, wob: .1, twice: false }); pen(g, [[hx - 2.6, -85.2], [hx, -84.4], [hx + 2.6, -85.2]], { colour: ink.red, width: 1.8, wob: .1, twice: false });
  const tier = (y, w, h) => { const q = curve([[-w, y], [-w * 1.06, y - h * .5], [-w * .84, y - h], [w * .84, y - h], [w * 1.06, y - h * .5], [w, y]]); fill(g, q, ink.gold); pen(g, q, { colour: line, close: true, width: 1.6, wob: .2, twice: false }); };
  [[-101, 12, 7], [-107.5, 10.2, 7], [-114, 8.2, 6.5], [-120, 6, 6], [-125.5, 3.8, 5]].forEach(q => tier(...q)); beads([[0, -133]], 2.6, ink.gold);
  beads([[0, -104.5]], 2.4, ink.red); beads([[-6.5, -104], [6.5, -104]], 1.4, ink.teal); beads([[0, -111]], 1.7, ink.teal); beads([[0, -117.3]], 1.4, ink.red);
};
