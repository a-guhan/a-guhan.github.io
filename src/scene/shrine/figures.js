// Everyone and everything inside the Big Temple, each drawn round the middle of its own foot.
import { ink, night } from '../../engine/stage.js';
import { crayon, curve, fill, pen, ring, sharp, shape } from '../../engine/hand.js';
import { person } from '../people.js';

const STONE = '#9c8fb0', BRONZE = '#c9862b';
export const at = (g, [x, y], s, draw) => { g.save(); g.translate(x, y); g.scale(s, s); draw(); g.restore(); };
export const bar = (g, x, y, w, h, colour, opts) => sharp(g, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]], colour, opts);

export const guard = (g, e) => { // a door guardian: huge, four armed, tusked, leaning on his club, as the Cholas carved them
  g.scale(e, 1); const limb = (w, ...q) => { const l = curve(q, false); pen(g, l, { width: w + 3, wob: .3, twice: false }); pen(g, l, { colour: STONE, width: w, wob: .3, twice: false }); };
  bar(g, 0, 0, 62, 9, ink.lilac, { angle: .1 }); limb(8, [-26, -9], [-25, -60], [-22, -98]); shape(g, ring(-26, -22, 9, 10, 1.5), STONE, { gap: 5 }); // the club
  limb(11, [-4, -78], [-7, -44], [-5, -12]); limb(11, [6, -78], [22, -56], [8, -38], [-12, -40]); // one leg crossed over
  limb(7, [10, -124], [28, -132], [34, -152]); limb(7, [-10, -124], [-28, -134], [-33, -152]); // the raised pair
  shape(g, curve([[-17, -128], [0, -133], [17, -128], [13, -96], [14, -74], [-14, -74], [-13, -96]]), STONE, { tint: .5 });
  limb(8, [-15, -122], [-27, -108], [-23, -94]); limb(8, [15, -122], [27, -112], [20, -100], [32, -98]); // one hand on the club, one pointing to the god
  pen(g, curve([[-13, -126], [-4, -108], [13, -90]], false), { colour: ink.gold, width: 2.6, twice: false }); pen(g, [[-14, -80], [0, -76], [14, -80]], { colour: ink.gold, width: 5, twice: false }); pen(g, [[-2, -76], [0, -62], [-3, -50]], { colour: ink.red, width: 5, twice: false });
  shape(g, curve([[-11, -150], [0, -156], [11, -150], [9, -136], [0, -130], [-9, -136]]), STONE, { tint: .5 }); shape(g, curve([[-12, -150], [-9, -168], [0, -178], [9, -168], [12, -150], [0, -154]]), ink.gold);
  [-4.4, 4.4].forEach(x => { fill(g, ring(x, -144.5, 2.6, 8), '#fffaf0'); fill(g, ring(x, -144.5, 1.3, 6), '#231634'); pen(g, [[x * .9, -137], [x * 1.05, -134]].flatMap(q => [q, q]), { colour: '#fffaf0', width: 2.2, wob: 0, twice: false }); }); pen(g, curve([[-5, -138], [0, -136], [5, -138]], false), { width: 1.5, wob: .2 });
};

export const linga = g => { // the shaft on its round base, with sacred ash, a red mark, bilva leaves and flowers
  const dark = night ? '#4a4368' : '#5d5573', half = [[62, -2], [62, -13], [48, -19], [42, -30], [48, -40], [66, -45], [66, -57]], base = [...half, ...half.map(([x, y]) => [-x, y]).reverse()];
  const shaft = [[-31, -54], [-32, -90], [-31, -128], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1 - i / 8); return [Math.cos(a) * 31, -134 - Math.sin(a) * 30]; }), [31, -128], [32, -90], [31, -54]];
  const glow = g.createRadialGradient(0, -100, 10, 0, -100, 118); glow.addColorStop(0, night ? '#ffc441aa' : '#ffd977dd'); glow.addColorStop(1, '#ff8a3d00'); g.fillStyle = glow; g.fillRect(-90, -215, 180, 215);
  fill(g, shaft, dark); crayon(g, shaft, '#8d82a8', { gap: 7, width: 2.5, slip: 1, solid: false, tint: 0, alpha: .5 }); pen(g, shaft, { close: true, width: 2.8, wob: .6, colour: night ? ink.ink : '#231634' });
  fill(g, base, dark); crayon(g, base, '#a79cc0', { angle: .1, gap: 6, width: 3, slip: 1, solid: false, tint: .1, alpha: .6 }); pen(g, base, { close: true, width: 2.6, wob: .6, colour: night ? ink.ink : '#231634' });
  [-126, -118, -110].forEach(y => pen(g, [[-21, y - 2], [0, y], [21, y - 2]], { colour: '#fffaf0', width: 4.4, wob: .5, twice: false })); fill(g, ring(0, -118, 5.6, 12), ink.red); fill(g, ring(0, -118, 2, 8), ink.gold);
  const wreath = curve([[-34, -100], [-27, -72], [0, -60], [27, -72], [34, -100]], false);
  wreath.forEach(([x, y], i) => { fill(g, ring(x, y, 5.2, 8), i % 2 ? '#ffc441' : '#ff6a2b'); fill(g, ring(x, y, 1.8, 6), '#fffaf0'); });
  [-12, 0, 12].forEach((x, i) => { for (const d of [-5, 0, 5]) pen(g, [[x, -163 + Math.abs(i - 1) * 4], [x + d, -170], [x + d * 1.5, -174 + Math.abs(d)]], { colour: '#2fa56f', width: 4, wob: .2, twice: false }); });
  for (let x = -50; x <= 50; x += 12.5) fill(g, ring(x, -58, 3.6, 7), [ink.pink, '#fffaf0', ink.red][Math.abs(Math.round(x / 12.5)) % 3]);
};

export const nataraja = (g, lamp) => { // Adavallan, the one who dances: a bronze in his ring of flames
  g.globalAlpha = .8; fill(g, ring(0, -76, 49, 24), night ? '#2b1d4c' : '#fff6e4'); g.globalAlpha = 1; bar(g, 0, 0, 84, 12, ink.orange, { angle: .1 }); bar(g, 0, -12, 62, 8, ink.gold, { angle: .1 });
  for (let i = 0; i < 19; i++) { const a = Math.PI * (.72 + i / 18 * 1.56), x = Math.cos(a) * 52, y = -76 + Math.sin(a) * 54; pen(g, [[x, y], [x + Math.cos(a) * 6 - 1.5, y + Math.sin(a) * 6], [x + Math.cos(a) * 11, y + Math.sin(a) * 11]], { colour: i % 2 ? ink.red : ink.orange, width: 4.5, twice: false, wob: .4 }); }
  const halo = Array.from({ length: 25 }, (_, i) => { const a = Math.PI * (.68 + i / 24 * 1.64); return [Math.cos(a) * 49, -76 + Math.sin(a) * 51]; }); pen(g, halo, { width: 6.5, wob: .4, twice: false }); pen(g, halo, { colour: ink.gold, width: 3.6, wob: .4, twice: false });
  const limb = (w, ...q) => { const l = curve(q, false); pen(g, l, { width: w + 2.4, wob: .2, twice: false }); pen(g, l, { colour: BRONZE, width: w, wob: .2, twice: false }); }, knob = (x, y, r, c = BRONZE) => { fill(g, ring(x, y, r + 1.2, 10), ink.ink); fill(g, ring(x, y, r, 10), c); };
  limb(7, [-16, -23], [0, -25], [14, -23]); knob(-19, -25, 4.5); // the dwarf of forgetting, underfoot
  for (const e of [-1, 1]) for (const d of [0, 6, 12]) pen(g, curve([[e * 5, -108], [e * 20, -107 + d], [e * 38, -112 + d]], false), { colour: BRONZE, width: 2.2, twice: false, wob: .4 }); // locks flying as he turns
  limb(5, [-8, -94], [-24, -92], [-34, -104]); limb(5, [8, -94], [24, -92], [34, -104]); // the drum, and the flame
  limb(8, [2, -62], [10, -46], [2, -30]); limb(8, [0, -62], [-12, -62], [4, -54], [25, -58]); // planted, and lifted across
  const body = curve([[-9, -97], [9, -97], [6, -80], [8, -62], [-7, -62], [-6, -80]]); fill(g, body, BRONZE); pen(g, body, { close: true, width: 1.8, wob: .3 }); pen(g, [[-8, -65], [0, -62], [9, -65]], { colour: ink.red, width: 3.5, wob: .2, twice: false });
  limb(5, [-8, -93], [-18, -82], [-15, -90]); limb(5, [8, -93], [16, -80], [2, -78], [-14, -74], [-20, -66]); // fear not; and the hand that points to his foot
  knob(0, -106, 6.5); fill(g, curve([[-6, -110], [-4, -119], [0, -125], [4, -119], [6, -110]]), ink.gold); pen(g, curve([[-6, -110], [-4, -119], [0, -125], [4, -119], [6, -110]]), { close: true, width: 1.5, wob: .2 });
  [-2.4, 2.4].forEach(x => fill(g, ring(x, -106, .9, 6), '#231634')); pen(g, [[-2, -103], [0, -102.2], [2, -103]], { colour: '#231634', width: 1, wob: 0, twice: false });
  knob(-35, -107, 3.4, ink.red); pen(g, [[-39, -111], [-35, -107], [-31, -103]], { width: 2, wob: .1 }); lamp(g, 35, -104, 1.1); fill(g, curve([[32, -105], [35, -116], [38, -105]]), ink.red);
};

export const nandi = (g, t) => { // face to face with the great bull, at rest, looking past you to the linga
  const both = draw => [-1, 1].forEach(e => { g.save(); g.scale(e, 1); draw(); g.restore(); }), blink = t % 5 < .25, stone = { tint: .45 }, flick = t % 7 < .4 ? 4 : 0;
  bar(g, 0, 0, 176, 13, ink.lilac, { angle: .1 });
  shape(g, curve([[-70, -14], [-74, -58], [-52, -96], [-22, -110], [0, -126], [22, -110], [52, -96], [74, -58], [70, -14]]), STONE, stone); // the body and its hump, behind
  both(() => { shape(g, curve([[24, -13], [26, -34], [48, -40], [70, -30], [72, -13]]), STONE, stone); shape(g, curve([[8, -13], [10, -24], [26, -27], [38, -13]]), STONE, stone); }); // knees folded
  shape(g, curve([[-34, -26], [-40, -66], [-30, -92], [30, -92], [40, -66], [34, -26], [0, -18]]), STONE, stone); // dewlap
  for (const [drop, wide, tone] of [[44, 36, 'gold'], [30, 33, 'orange']]) curve([[-wide, -74], [-wide * .7, -74 + drop * .7], [0, -74 + drop], [wide * .7, -74 + drop * .7], [wide, -74]], false).forEach(([x, y], i) => { fill(g, ring(x, y, 4.2, 8), ink.ink); fill(g, ring(x, y, 3.2, 8), i % 2 ? ink.red : ink[tone]); });
  fill(g, ring(0, -24, 7, 10), ink.ink); fill(g, ring(0, -24, 5.4, 10), ink.gold); // bell
  both(() => { const horn = curve([[13, -124], [24, -134], [24, -150]], false); pen(g, horn, { width: 10, wob: .3, twice: false }); pen(g, horn, { colour: ink.gold, width: 6.5, wob: .3, twice: false }); shape(g, curve([[22, -114], [40, -120 - flick], [50, -112 - flick], [38, -103]]), STONE, stone); });
  shape(g, curve([[-21, -124], [0, -129], [21, -124], [24, -106], [16, -82], [17, -68], [0, -60], [-17, -68], [-16, -82], [-24, -106]]), STONE, stone);
  both(() => { if (blink) pen(g, [[8, -104], [13, -102], [18, -104]], { width: 2.2, wob: .1 }); else { fill(g, ring(13, -104, 5.4, 11, .9), '#fffaf0'); pen(g, ring(13, -104, 5.4, 11, .9), { close: true, width: 1.4, wob: .1 }); fill(g, ring(12.5, -104, 2.9, 8), '#231634'); } fill(g, ring(7, -72, 2.2, 8), '#231634'); });
  [-119, -115].forEach(y => pen(g, [[-9, y], [0, y + 1], [9, y]], { colour: '#fffaf0', width: 2.6, wob: .2, twice: false })); fill(g, ring(0, -117, 2.6, 9), ink.red); pen(g, curve([[-8, -66], [0, -64], [8, -66]], false), { width: 1.8, wob: .2 });
};

export const gateway = g => { // Rajaraja's own gateway, across the courtyard: low and broad, a wagon roof on top
  bar(g, -38, 0, 46, 46, ink.gold, { gap: 5 }); bar(g, 38, 0, 46, 46, ink.gold, { gap: 5 }); bar(g, 0, -46, 128, 8, ink.red, { angle: .1 }); bar(g, 0, -54, 108, 24, ink.orange, { gap: 5 }); bar(g, 0, -78, 112, 5, ink.red, { angle: .1 }); bar(g, 0, -83, 88, 20, ink.gold, { gap: 5 });
  [-36, -12, 12, 36].forEach(x => pen(g, curve([[x - 6, -56], [x - 6, -68], [x, -74], [x + 6, -68], [x + 6, -56]], false), { width: 2, wob: .3, twice: false }));
  shape(g, curve([[-44, -103], [-48, -116], [-34, -130], [34, -130], [48, -116], [44, -103]]), ink.pink); [-28, -9, 9, 28].forEach(x => pen(g, [[x, -130], [x, -137], [x, -143]], { colour: ink.gold, width: 3.5, wob: .2 }));
};

export const seated = (g, x, y, t, o) => { const cloth = curve([[-27, 14], [-22, 4], [0, 1], [22, 4], [27, 14], [12, 19], [-12, 19]]); shape(g, cloth.map(([a, b]) => [x + a, y + b]), ink[o.colour], { gap: 4.5, tint: .5 }); person(g, x, y, 'chola', t, { ...o, big: 1.05 }); };

export const dancer = (g, t, stone = false) => { // knees bent and turned out, as the temple's own carved dancers stand
  const m = Math.sin(t * 1.9), skin = stone ? STONE : '#a9602f', dress = stone ? STONE : ink.teal, top = stone ? STONE : ink.red, limb = (w, ...q) => { const l = curve(q, false); pen(g, l, { width: w + 2.6, wob: .2, twice: false }); pen(g, l, { colour: skin, width: w, wob: .2, twice: false }); e = l.at(-1); }; let e;
  g.translate(m * 3, 0); limb(6, [-17, -14], [-19, -5], [-25, -1]); limb(6, [17, -14], [19, -5], [25, -1]); [-18.5, 18.5].forEach(x => pen(g, [[x - 4, -7], [x, -6], [x + 4, -7]], { colour: ink.gold, width: 3.5, wob: .2, twice: false })); // ankle bells
  shape(g, curve([[-9, -46], [9, -46], [27, -28], [22, -10], [6, -16], [0, -8], [-6, -16], [-22, -10], [-27, -28]]), dress, { gap: 4.5, tint: .5 }); [-4, 0, 4].forEach(x => pen(g, [[x * .4, -44], [x, -28], [x * 1.4, -13]], { colour: ink.gold, width: 2.4, wob: .2, twice: false }));
  limb(5.5, [-9, -66], [-26, -60 - m * 5], [-32, -78 - m * 8]); limb(5.5, [9, -66], [26, -66 + m * 5], [35, -56 + m * 8]); fill(g, ring(...e, 3, 8), skin);
  shape(g, curve([[-10, -69], [0, -71], [10, -69], [8, -56], [9, -45], [-9, -45], [-8, -56]]), top, { gap: 4, tint: .5 }); pen(g, [[-9, -46], [0, -44], [9, -46]], { colour: ink.gold, width: 4, wob: .2, twice: false }); pen(g, curve([[-6, -69], [0, -60], [6, -69]], false), { colour: ink.gold, width: 2.6, wob: .2, twice: false });
  g.translate(m * 2, 0); fill(g, ring(8, -91, 6.5, 10), '#231634'); for (let a = 0; a < 5; a++) fill(g, ring(5 + a * 2.6, -97 + Math.abs(a - 2), 2.3, 7), '#fffaf0'); // jasmine in her hair
  fill(g, [[-3, -76], [3, -76], [4, -68], [-4, -68]], skin); const head = curve([[-8.5, -84], [-7, -92], [0, -95], [7, -92], [8.5, -84], [5, -77], [0, -74.5], [-5, -77]]); fill(g, head, skin); pen(g, head, { close: true, width: 1.8, wob: .3 }); fill(g, curve([[-8.6, -85], [-7, -93], [0, -96.5], [7, -93], [8.6, -85], [4, -91], [0, -92.5], [-4, -91]]), '#231634');
  [-3.3, 3.3].forEach(x => { fill(g, ring(x, -84.4, 1.4, 8), '#231634'); pen(g, [[x - 2.4, -87], [x, -87.8], [x + 2.4, -87]], { colour: '#231634', width: 1, wob: 0, twice: false }); fill(g, ring(x * 2.8, -79, 2.4, 8), ink.gold); }); fill(g, ring(0, -88.6, 1.2, 7), ink.red); pen(g, curve([[-2.6, -78.8], [0, -77.6], [2.6, -78.8]], false), { colour: '#7c2f35', width: 1.5, wob: 0, twice: false });
};

export const devotee = (g, x, y, t, colour, woman) => { // from behind, hands joined above the head
  const up = Math.sin(t * 1.1 + x) * 1.5, skin = '#a9602f', limb = (...q) => { const l = curve(q, false); pen(g, l, { width: 8, wob: .2, twice: false }); pen(g, l, { colour: skin, width: 5.4, wob: .2, twice: false }); };
  g.save(); g.translate(x, y); limb([-12, -24], [-17, -44], [-2, -66 + up]); limb([12, -24], [17, -44], [2, -66 + up]); fill(g, curve([[-4, -62 + up], [0, -75 + up], [4, -62 + up]]), skin); pen(g, curve([[-4, -62 + up], [0, -75 + up], [4, -62 + up]]), { close: true, width: 1.5, wob: .2 });
  const back = curve([[-15, 10], [-14, -18], [-8, -30], [8, -30], [14, -18], [15, 10]]);
  if (woman) shape(g, back, ink[colour], { gap: 4.5, tint: .5 }); else { fill(g, back, skin); pen(g, back, { close: true, width: 2, wob: .4 }); pen(g, [[-9, -28], [2, -10], [12, 4]], { colour: '#fffaf0', width: 2.2, wob: .2, twice: false }); shape(g, [[-16, 12], [-15, -1], [15, -1], [16, 12]], ink[colour], { gap: 4.5, tint: .5 }); }
  fill(g, ring(0, -41, 10.5, 14), '#231634'); pen(g, ring(0, -41, 10.5, 14), { close: true, width: 1.6, wob: .3 });
  if (!woman) { fill(g, ring(6, -51, 6, 10), '#231634'); pen(g, ring(6, -51, 6, 10), { close: true, width: 1.4, wob: .2 }); } // a top knot, or a long braid with jasmine
  else { pen(g, [[0, -38], [2, -16], [0, 6]], { width: 9, wob: .3, twice: false }); pen(g, [[0, -38], [2, -16], [0, 6]], { colour: '#231634', width: 6.5, wob: .3, twice: false }); for (let y = -44; y < 4; y += 8) fill(g, ring(Math.sin(y) * 1.5 + 1, y, 2.5, 7), y % 3 ? '#fffaf0' : ink.gold); }
  g.restore();
};
