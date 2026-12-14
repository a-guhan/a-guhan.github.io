// Inside the Big Temple: Shiva as the great linga, seen from the hall in front of him. The linga, the guardians at the door,
// the bronze dancer, the hymn singers with two drums and the temple dancers are recorded; who sat where is imagined.
import { H, W, horizon, ink, night, size, still } from '../engine/stage.js';
import { lampSet } from '../engine/lamps.js';
import { crayon, curve, fill, near, pen, ring, rnd, seed, sharp, shape, sow } from '../engine/hand.js';
import { arrived, clock } from '../story.js';
import { drawNote } from './lettering.js';
import { person } from './people.js';

const scale = () => Math.min((horizon - 62) / 300, W / 410); // of the building: the door and its guardians always fit
export const folk = () => Math.max(.66, size); // of the people and Nandi
const floor = share => horizon + (H - horizon) * share;
const fixed = lampSet(), carried = lampSet(); let lamp = fixed.lamp; // lamps on the building, and those redrawn with the people
const STONE = '#9c8fb0', BRONZE = '#c9862b';

// where everyone is, as the middle of their foot. The doorway and what is in it share the building's scale.
export const spots = () => { const a = scale(), slim = W < 640; return { a,
  linga: [W / 2, horizon], guards: [-1, 1].map(e => [W / 2 + e * 142 * a, horizon + 4]), priest: [W / 2 + 62 * a, horizon + 2],
  nataraja: [W * (slim ? .17 : .16), floor(slim ? .42 : .2)], nandi: [W * (slim ? .78 : .81), floor(slim ? .42 : .46)],
  singers: [W * (slim ? .25 : .25), floor(slim ? .72 : .74)], dancer: [W * (slim ? .72 : .66), floor(slim ? .76 : .78)], devotees: [W * .5, floor(1) - 14 * folk()],
  lamps: [-1, 1].map(e => [W / 2 + e * (slim ? 66 : 104) * a, floor(slim ? .14 : .2)]) }; };

const at = (g, [x, y], s, draw) => { g.save(); g.translate(x, y); g.scale(s, s); draw(); g.restore(); };
const bar = (g, x, y, w, h, colour, opts) => sharp(g, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]], colour, opts);

const opening = (g, x0, x1, top, foot, k, orb) => { // between the pillars, the sky outside
  if (x1 - x0 < 8) return; const w = x1 - x0, h = foot - top, frame = [[x0, top], [x1, top], [x1, foot], [x0, foot]];
  g.save(); g.beginPath(); g.rect(x0, top, w, h); g.clip(); fill(g, frame, night ? '#0b0820' : '#eefaff');
  for (let i = 0; i < 9; i++) { sow(3100 + i * 13 + k + Math.round(x0)); const y = top + h * rnd(), x = x0 + w * rnd(), l = w * .5; pen(g, [[x - l / 2, y], [x, y - 3], [x + l / 2, y - 7]], { colour: [ink.teal, ink.lilac, ink.gold][i % 3], width: 8, alpha: night ? .2 : .32, twice: false }); }
  if (night) for (let i = 0; i < 16; i++) { sow(3300 + i * 7 + Math.round(x0)); const x = x0 + w * rnd(), y = top + h * .8 * rnd(), q = 1 + rnd() * 1.6; sow(seed + k); fill(g, ring(x + near(.4), y + near(.4), q, 6), i % 3 ? ink.ink : ink.gold); }
  if (orb) { const c = ring(x0 + w * .55, top + h * .42, Math.min(w * .2, 30), 20); fill(g, c, night ? '#fbeec2' : ink.paper); crayon(g, c, night ? ink.gold : ink.orange, { gap: 6, width: 4, solid: false, alpha: night ? .35 : .85 }); pen(g, c, { close: true, width: 2, colour: night ? ink.ink : ink.red }); }
  for (let x = x0 + 14; x < x1 + 20; x += 34) { sow(3400 + x | 0); const y = foot - 22 - rnd() * 16; pen(g, [[x, foot], [x + 2, y + 10], [x, y]], { width: 3 }); for (const d of [-13, -7, 7, 13]) pen(g, [[x, y], [x + d * .6, y - 6], [x + d, y + 3]], { colour: ink.mint, width: 4, twice: false }); } // palms over the wall
  g.restore(); pen(g, [...frame, frame[0]].flatMap(q => [q, q]), { width: 2.4, wob: .7 });
};

const guard = (g, e) => { // a door guardian: huge, four armed, tusked, leaning on his club, as the Cholas carved them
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

const linga = g => { // the shaft on its round base, with sacred ash, a red mark, bilva leaves and flowers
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

const nataraja = g => { // Adavallan, the one who dances: a bronze in his ring of flames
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

const nandi = (g, t) => { // a granite bull at rest, facing the linga, dressed with bells and flowers
  const blink = t % 5 < .25, tail = Math.sin(t * 1.4) * 4; bar(g, 2, 0, 176, 12, ink.lilac, { angle: .1 });
  pen(g, curve([[74, -46], [88, -34], [84 + tail, -16]], false), { width: 5, wob: .4, twice: false });
  shape(g, curve([[-46, -14], [-44, -62], [-34, -76], [-18, -92], [-2, -74], [34, -72], [68, -62], [80, -36], [74, -14]]), STONE, { tint: .45 }); // back, with its hump
  shape(g, curve([[26, -14], [28, -40], [52, -46], [70, -30], [66, -13]]), STONE, { tint: .45, angle: .6 }); shape(g, curve([[-56, -12], [-50, -24], [-14, -24], [-10, -13]]), STONE, { tint: .45 }); // folded legs
  shape(g, curve([[-44, -50], [-40, -86], [-52, -104], [-70, -100], [-88, -78], [-90, -68], [-78, -63], [-62, -70], [-58, -44]]), STONE, { tint: .45 }); // neck and muzzle
  for (const x of [-64, -50]) { const horn = curve([[x, -101], [x - 4, -114], [x + 3, -122]], false); pen(g, horn, { width: 8, wob: .3, twice: false }); pen(g, horn, { colour: ink.gold, width: 5, wob: .3, twice: false }); }
  shape(g, curve([[-50, -98], [-36, -104], [-30, -96], [-42, -90]]), STONE, { tint: .45 });
  if (blink) pen(g, [[-73, -87], [-70, -86], [-67, -87]], { width: 2, wob: .1 }); else { fill(g, ring(-70, -88, 4.2, 10), '#fffaf0'); fill(g, ring(-71, -88, 2.3, 8), '#231634'); }
  fill(g, ring(-86, -72, 1.6, 7), '#231634'); pen(g, [[-84, -66], [-78, -66.5], [-73, -69]], { width: 1.8, wob: .2 }); pen(g, [[-66, -97], [-72, -94], [-77, -89]], { colour: '#fffaf0', width: 2.6, wob: .2, twice: false });
  for (const [l, tone] of [[[[-60, -66], [-50, -56], [-36, -70]], 'gold'], [[[-58, -50], [-44, -38], [-32, -56]], 'orange']]) curve(l, false).forEach(([x, y], i) => { fill(g, ring(x, y, 4, 8), ink.ink); fill(g, ring(x, y, 3, 8), i % 2 ? ink.red : ink[tone]); });
  shape(g, curve([[-2, -74], [34, -72], [38, -34], [-4, -34]]), ink.red, { gap: 5 }); pen(g, [[-4, -37], [16, -35], [38, -37]], { colour: ink.gold, width: 4, twice: false }); fill(g, ring(-46, -34, 5, 9), ink.ink); fill(g, ring(-46, -34, 3.6, 9), ink.gold); // cloth and bell
};

const seated = (g, x, y, t, o) => { const cloth = curve([[-27, 14], [-22, 4], [0, 1], [22, 4], [27, 14], [12, 19], [-12, 19]]); shape(g, cloth.map(([a, b]) => [x + a, y + b]), ink[o.colour], { gap: 4.5, tint: .5 }); person(g, x, y, 'chola', t, { ...o, big: 1.05 }); };

const dancer = (g, t) => { // knees bent and turned out, as the temple's own carved dancers stand
  const m = Math.sin(t * 1.9), skin = '#a9602f', limb = (w, ...q) => { const l = curve(q, false); pen(g, l, { width: w + 2.6, wob: .2, twice: false }); pen(g, l, { colour: skin, width: w, wob: .2, twice: false }); e = l.at(-1); }; let e;
  g.translate(m * 3, 0); limb(6, [-17, -14], [-19, -5], [-25, -1]); limb(6, [17, -14], [19, -5], [25, -1]); [-18.5, 18.5].forEach(x => pen(g, [[x - 4, -7], [x, -6], [x + 4, -7]], { colour: ink.gold, width: 3.5, wob: .2, twice: false })); // ankle bells
  shape(g, curve([[-9, -46], [9, -46], [27, -28], [22, -10], [6, -16], [0, -8], [-6, -16], [-22, -10], [-27, -28]]), ink.teal, { gap: 4.5, tint: .5 }); [-4, 0, 4].forEach(x => pen(g, [[x * .4, -44], [x, -28], [x * 1.4, -13]], { colour: ink.gold, width: 2.4, wob: .2, twice: false }));
  limb(5.5, [-9, -66], [-26, -60 - m * 5], [-32, -78 - m * 8]); limb(5.5, [9, -66], [26, -66 + m * 5], [35, -56 + m * 8]); fill(g, ring(...e, 3, 8), skin);
  shape(g, curve([[-10, -69], [0, -71], [10, -69], [8, -56], [9, -45], [-9, -45], [-8, -56]]), ink.red, { gap: 4, tint: .5 }); pen(g, [[-9, -46], [0, -44], [9, -46]], { colour: ink.gold, width: 4, wob: .2, twice: false }); pen(g, curve([[-6, -69], [0, -60], [6, -69]], false), { colour: ink.gold, width: 2.6, wob: .2, twice: false });
  g.translate(m * 2, 0); fill(g, ring(8, -91, 6.5, 10), '#231634'); for (let a = 0; a < 5; a++) fill(g, ring(5 + a * 2.6, -97 + Math.abs(a - 2), 2.3, 7), '#fffaf0'); // jasmine in her hair
  fill(g, [[-3, -76], [3, -76], [4, -68], [-4, -68]], skin); const head = curve([[-8.5, -84], [-7, -92], [0, -95], [7, -92], [8.5, -84], [5, -77], [0, -74.5], [-5, -77]]); fill(g, head, skin); pen(g, head, { close: true, width: 1.8, wob: .3 }); fill(g, curve([[-8.6, -85], [-7, -93], [0, -96.5], [7, -93], [8.6, -85], [4, -91], [0, -92.5], [-4, -91]]), '#231634');
  [-3.3, 3.3].forEach(x => { fill(g, ring(x, -84.4, 1.4, 8), '#231634'); pen(g, [[x - 2.4, -87], [x, -87.8], [x + 2.4, -87]], { colour: '#231634', width: 1, wob: 0, twice: false }); fill(g, ring(x * 2.8, -79, 2.4, 8), ink.gold); }); fill(g, ring(0, -88.6, 1.2, 7), ink.red); pen(g, curve([[-2.6, -78.8], [0, -77.6], [2.6, -78.8]], false), { colour: '#7c2f35', width: 1.5, wob: 0, twice: false });
};

const devotee = (g, x, y, t, colour, woman) => { // from behind, hands joined above the head
  const up = Math.sin(t * 1.1 + x) * 1.5, skin = '#a9602f', limb = (...q) => { const l = curve(q, false); pen(g, l, { width: 8, wob: .2, twice: false }); pen(g, l, { colour: skin, width: 5.4, wob: .2, twice: false }); };
  g.save(); g.translate(x, y); limb([-12, -24], [-17, -44], [-2, -66 + up]); limb([12, -24], [17, -44], [2, -66 + up]); fill(g, curve([[-4, -62 + up], [0, -75 + up], [4, -62 + up]]), skin); pen(g, curve([[-4, -62 + up], [0, -75 + up], [4, -62 + up]]), { close: true, width: 1.5, wob: .2 });
  const back = curve([[-15, 10], [-14, -18], [-8, -30], [8, -30], [14, -18], [15, 10]]);
  if (woman) shape(g, back, ink[colour], { gap: 4.5, tint: .5 }); else { fill(g, back, skin); pen(g, back, { close: true, width: 2, wob: .4 }); pen(g, [[-9, -28], [2, -10], [12, 4]], { colour: '#fffaf0', width: 2.2, wob: .2, twice: false }); shape(g, [[-16, 12], [-15, -1], [15, -1], [16, 12]], ink[colour], { gap: 4.5, tint: .5 }); }
  fill(g, ring(0, -41, 10.5, 14), '#231634'); pen(g, ring(0, -41, 10.5, 14), { close: true, width: 1.6, wob: .3 }); 
  if (!woman) { fill(g, ring(6, -51, 6, 10), '#231634'); pen(g, ring(6, -51, 6, 10), { close: true, width: 1.4, wob: .2 }); } // a top knot, or a long braid with jasmine
  else { pen(g, [[0, -38], [2, -16], [0, 6]], { width: 9, wob: .3, twice: false }); pen(g, [[0, -38], [2, -16], [0, 6]], { colour: '#231634', width: 6.5, wob: .3, twice: false }); for (let y = -44; y < 4; y += 8) fill(g, ring(Math.sin(y) * 1.5 + 1, y, 2.5, 7), y % 3 ? '#fffaf0' : ink.gold); }
  g.restore();
};

export const drawHall = (g, k) => { // everything that stays still, drawn three ways like the sky outside
  const { a, guards, nataraja: dance } = spots(), cx = W / 2, top = horizon - 300 * a, wall = night ? '#4a2f5c' : '#ffd9a0';
  fixed.clear(); lamp = fixed.lamp; sow(3000 + k); fill(g, [[0, 0], [W, 0], [W, horizon], [0, horizon]], night ? '#1d1438' : '#fff6e4'); crayon(g, [[0, 0], [W, 0], [W, horizon], [0, horizon]], wall, { gap: 17, width: 9, alpha: night ? .34 : .42, tint: .12, solid: false });
  const edge = Math.max(190 * a, W * .23); for (const e of [-1, 1]) { const far = W / 2, span = [cx + e * edge, cx + e * far].sort((p, q) => p - q), posts = Math.max(1, Math.round((far - edge) / (170 * a))); const w = (span[1] - span[0]) / posts; for (let i = 0; i < posts; i++) opening(g, span[0] + i * w, span[0] + (i + 1) * w, horizon - 218 * a, horizon - 40 * a, k, e > 0 && i === 0); }
  fill(g, [[0, horizon], [W, horizon], [W, H], [0, H]], night ? '#231a45' : '#fdeed2'); sow(3500 + k);
  for (let i = 0; i < 7; i++) { const y = floor((i / 7) ** 1.5); pen(g, [[0, y], [W / 2, y], [W, y]], { width: 1.6, alpha: .3, wob: 1.5, twice: false }); } for (let i = -8; i <= 8; i++) pen(g, [[cx + i * W * .06, horizon], [cx + i * W * .09, floor(.5)], [cx + i * W * .12, H]], { width: 1.6, alpha: .25, wob: 1.5, twice: false });
  if (!night) for (const [x, w] of [[.04, .1], [.8, .12]]) { g.globalAlpha = .2; fill(g, [[W * x, horizon], [W * (x + w), horizon], [W * (x + w * 1.3 + (x < .5 ? .16 : -.12)), H], [W * (x + (x < .5 ? .16 : -.12)), H]], '#ffc441'); g.globalAlpha = 1; } // sunlight, falling in
  const post = x => at(g, [x, horizon], a, () => { bar(g, 0, 0, 46, 16, ink.orange, { angle: .1 }); bar(g, 0, -16, 32, 190, ink.gold, { gap: 8 }); bar(g, 0, -206, 54, 13, ink.red, { angle: .1 }); bar(g, 0, -219, 40, 10, ink.orange); [-70, -150].forEach(y => pen(g, [[-16, y], [0, y + 1], [16, y]], { colour: ink.red, width: 4, twice: false })); });
  for (let x = edge; x < W / 2 + 40; x += Math.max(120 * a, (W / 2 - edge) / Math.max(1, Math.round((W / 2 - edge) / (170 * a))))) { post(cx - x); post(cx + x); }
  fill(g, [[0, top - 4], [W, top - 4], [W, horizon - 228 * a], [0, horizon - 228 * a]], night ? '#2b1d4c' : '#fff0cf'); sharp(g, [[-9, horizon - 228 * a], [W + 9, horizon - 228 * a], [W + 9, horizon - 250 * a], [-9, horizon - 250 * a]], ink.orange, { angle: .05, gap: 7 }); // beam
  for (let x = 12 * a; x < W; x += 25 * a) pen(g, [[x - 8 * a, horizon - 252 * a], [x, horizon - 268 * a], [x + 8 * a, horizon - 252 * a]], { colour: ink.red, width: 3.4 * a, twice: false, wob: .5 });
  at(g, [cx, horizon], a, () => { // the doorway, dark within
    bar(g, 0, 0, 226, 8, ink.orange, { angle: .1 }); bar(g, 0, -8, 206, 236, ink.red, { gap: 7 }); bar(g, 0, 0, 184, 222, ink.gold, { gap: 7 }); fill(g, [[-84, 0], [-84, -212], [84, -212], [84, 0]], night ? '#1a0f24' : '#3a1c3f'); pen(g, [[-84, 0], [-84, -212], [84, -212], [84, 0]].flatMap(q => [q, q]), { width: 2.6, wob: .5 });
    linga(g); for (let x = -78; x <= 78; x += 13) { const y = -208 + (1 - (x / 78) ** 2) * 14; pen(g, [[x - 5, y], [x, y + 11], [x + 5, y]], { colour: '#2fa56f', width: 5, wob: .4, twice: false }); fill(g, ring(x + 6, y + 1, 3.4, 7), ink.gold); } // mango leaves and marigolds
    for (const x of [-64, -44, 44]) { pen(g, [[x, -206], [x, -190], [x, -172]], { colour: ink.gold, width: 1.5, twice: false }); fill(g, curve([[x - 6, -172], [x + 6, -172], [x, -165]]), ink.gold); lamp(g, x, -174, 1.15); }
  });
  guards.forEach((spot, i) => at(g, spot, a * 1.02, () => guard(g, i ? -1 : 1))); at(g, dance, folk() * (W < 640 ? .92 : 1.15), () => nataraja(g));
};

export const drawFolk = (g, k) => { // everyone who moves
  const t = clock, s = folk(), { a, lamps, priest, nandi: bull, singers, dancer: dance, devotees } = spots(); carried.clear(); lamp = carried.lamp; sow(3700 + k * 17);
  at(g, priest, a * .92, () => { const cloth = curve([[-13, 0], [-14, -46], [14, -46], [13, 0]]); fill(g, cloth, '#fffaf0'); pen(g, cloth, { close: true, width: 2, colour: '#2b1d5e' }); pen(g, [[0, -44], [2, -24], [0, -4]], { colour: ink.red, width: 2, twice: false }); person(g, 0, -48, 'chola', t, { colour: 'gold', hail: true, big: 1 }); const x = 21 + Math.sin(t * 5) * 1.2, y = -86 + Math.sin(t * 2.2) * 1.3; pen(g, [[x - 6, y], [x, y + 3], [x + 6, y]], { colour: ink.gold, width: 4, wob: .2 }); lamp(g, x, y - 1, 1.5); });
  for (const spot of lamps) at(g, spot, a * .9, () => { pen(g, [[0, -4], [0, -34], [0, -64]], { width: 7, wob: .2, twice: false }); pen(g, [[0, -4], [0, -34], [0, -64]], { colour: ink.gold, width: 4, wob: .2, twice: false }); shape(g, curve([[-16, 0], [-10, -8], [10, -8], [16, 0]]), ink.gold); shape(g, curve([[-15, -66], [15, -66], [8, -57], [-8, -57]]), ink.gold); [-12, 0, 12].forEach(x => lamp(g, x, -67, 1.1)); });
  at(g, bull, s * .92, () => nandi(g, t)); at(g, dance, s * 1.02, () => dancer(g, t));
  at(g, singers, s * .88, () => { seated(g, -34, -34, t, { colour: 'violet', sings: true }); seated(g, 26, -34, t + 1, { colour: 'red', sings: true }); seated(g, -66, 2, t + 2, { colour: 'orange', plays: 'udukkai' }); seated(g, -4, 4, t + .5, { colour: 'teal', sings: true }); seated(g, 60, 2, t + 3, { colour: 'pink', plays: 'mattalam' }); });
  at(g, devotees, s * .9, () => { const wide = Math.min(W / s / .9, 900), n = Math.max(5, Math.round(wide / 92)), tones = ['pink', 'red', 'gold', 'violet', 'mint', 'orange']; for (let i = 0; i < n; i++) devotee(g, (i - (n - 1) / 2) * wide / n, 12 + i % 2 * 7, t, tones[i % 6], i % 2); });
  fixed.light(g, t, true); carried.light(g, t, true); const age = still.matches ? 4 : clock - arrived, wide = W >= 640;
  if (age < 16) drawNote(g, k, age, Math.max(0, age - 15), 1, 'ஓம் நமசிவாய', 'Om Namasivaya', { cx: W / 2, y: wide ? Math.max(50, horizon - 250 * a - 62) : 92, room: W * (wide ? .2 : .6) });
};
