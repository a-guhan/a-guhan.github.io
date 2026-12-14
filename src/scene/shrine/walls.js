// The four walls of the hall. Each has a part that stays still and a part that moves. The linga, the guardians at the door,
// the bronze dancer, the singers, drums, pipes and dancers are all recorded; who sat where is imagined. The paintings and
// the carved dancers are really in the passages round the sanctum: here they are brought out where they can be seen.
import { H, W, horizon, ink, night, size, still } from '../../engine/stage.js';
import { lampSet } from '../../engine/lamps.js';
import { crayon, curve, fill, near, pen, ring, rnd, seed, sharp, shape, sow } from '../../engine/hand.js';
import { arrived, clock } from '../../story.js';
import { drawKing } from '../king.js';
import { drawNote } from '../lettering.js';
import { person } from '../people.js';
import { at, bar, dancer, devotee, gateway, guard, linga, nandi, nataraja, seated } from './figures.js';
import { drawMurals, muralBox } from './murals.js';
import { bounds } from './look.js';

const scale = () => Math.min((horizon - 62) / 300, W / 410); // of the building: the door and its guardians always fit
export const folk = () => Math.max(.66, size); // of the people and Nandi
const floor = share => horizon + (H - horizon) * share;

// where everyone is, as the middle of their foot, when their own wall is faced
export const spots = () => { const a = scale(), slim = W < 640, lamps = [-1, 1].map(e => [W / 2 + e * (slim ? 66 : 104) * a, floor(slim ? .14 : .2)]); return { a, lamps,
  linga: [W / 2, horizon], guards: [-1, 1].map(e => [W / 2 + e * 142 * a, horizon + 4]), priest: [W / 2 + 62 * a, horizon + 2],
  nataraja: [W * (slim ? .17 : .16), floor(slim ? .42 : .2)], singers: [W * .25, floor(slim ? .72 : .74)], dancer: [W * (slim ? .74 : .72), floor(slim ? .66 : .6)], devotees: [W * .5, floor(1) - 14 * folk()],
  nandi: [W / 2, floor(slim ? .3 : .34)], king: [W * (slim ? .74 : .72), floor(.36)], karanas: [W / 2, horizon - 112 * a], letters: [W / 2, horizon - 6 * a] }; };

const opening = (g, x0, x1, top, foot, k, orb) => { // between the pillars, the sky outside
  if (x1 - x0 < 8) return; const w = x1 - x0, h = foot - top, frame = [[x0, top], [x1, top], [x1, foot], [x0, foot]];
  g.save(); g.beginPath(); g.rect(x0, top, w, h); g.clip(); fill(g, frame, night ? '#0b0820' : '#eefaff');
  for (let i = 0; i < 9; i++) { sow(3100 + i * 13 + k + Math.round(x0)); const y = top + h * rnd(), x = x0 + w * rnd(), l = w * .5; pen(g, [[x - l / 2, y], [x, y - 3], [x + l / 2, y - 7]], { colour: [ink.teal, ink.lilac, ink.gold][i % 3], width: 8, alpha: night ? .2 : .32, twice: false }); }
  if (night) for (let i = 0; i < 16; i++) { sow(3300 + i * 7 + Math.round(x0)); const x = x0 + w * rnd(), y = top + h * .8 * rnd(), q = 1 + rnd() * 1.6; sow(seed + k); fill(g, ring(x + near(.4), y + near(.4), q, 6), i % 3 ? ink.ink : ink.gold); }
  if (orb) { const c = ring(x0 + w * .55, top + h * .42, Math.min(w * .2, 30), 20); fill(g, c, night ? '#fbeec2' : ink.paper); crayon(g, c, night ? ink.gold : ink.orange, { gap: 6, width: 4, solid: false, alpha: night ? .35 : .85 }); pen(g, c, { close: true, width: 2, colour: night ? ink.ink : ink.red }); }
  for (let x = x0 + 14; x < x1 + 20; x += 34) { sow(3400 + x | 0); const y = foot - 22 - rnd() * 16; pen(g, [[x, foot], [x + 2, y + 10], [x, y]], { width: 3 }); for (const d of [-13, -7, 7, 13]) pen(g, [[x, y], [x + d * .6, y - 6], [x + d, y + 3]], { colour: ink.mint, width: 4, twice: false }); } // palms over the wall
  g.restore(); pen(g, [...frame, frame[0]].flatMap(q => [q, q]), { width: 2.4, wob: .7 });
};


const lampStand = (g, lamp) => { pen(g, [[0, -4], [0, -34], [0, -64]], { width: 7, wob: .2, twice: false }); pen(g, [[0, -4], [0, -34], [0, -64]], { colour: ink.gold, width: 4, wob: .2, twice: false }); shape(g, curve([[-16, 0], [-10, -8], [10, -8], [16, 0]]), ink.gold); shape(g, curve([[-15, -66], [15, -66], [8, -57], [-8, -57]]), ink.gold); [-12, 0, 12].forEach(x => lamp(g, x, -67, 1.1)); };
const post = (g, x, a) => at(g, [x, horizon], a, () => { bar(g, 0, 0, 46, 16, ink.orange, { angle: .1 }); bar(g, 0, -16, 32, 190, ink.gold, { gap: 8 }); bar(g, 0, -206, 54, 13, ink.red, { angle: .1 }); bar(g, 0, -219, 40, 10, ink.orange); [-70, -150].forEach(y => pen(g, [[-16, y], [0, y + 1], [16, y]], { colour: ink.red, width: 4, twice: false })); });

const shell = (g, k, wall) => { // what every wall shares: plaster, a tiled floor, a beamed ceiling
  const a = scale(), { half, eye, left, top, wide, tall } = bounds(), right = left + wide, foot = top + tall, roof = horizon - 250 * a, c = W / 2;
  sow(3000 + k + wall * 50); fill(g, [[left, top], [right, top], [right, horizon], [left, horizon]], night ? '#1d1438' : '#fff6e4'); crayon(g, [[left, roof], [right, roof], [right, horizon], [left, horizon]], night ? '#4a2f5c' : '#ffd9a0', { gap: 17, width: 9, alpha: night ? .34 : .42, tint: .12, solid: false });
  fill(g, [[left, horizon], [right, horizon], [right, foot], [left, foot]], night ? '#231a45' : '#fdeed2'); fill(g, [[left, top], [right, top], [right, roof], [left, roof]], night ? '#2b1d4c' : '#fff0cf');
  const tile = (z0, colour, alpha, width) => { for (const z of [1, .84, .7, .57, .45, .34, .24]) pen(g, [[left, eye + z0 / z], [c, eye + z0 / z], [right, eye + z0 / z]], { colour, alpha, width, wob: 1, twice: false }); for (let i = -6; i <= 6; i++) { const x = i / 6 * half; pen(g, [1, .5, .2].map(z => [c + x / z, eye + z0 / z]), { colour, alpha, width, wob: .6, twice: false }); } };
  g.save(); g.beginPath(); g.rect(left, horizon, wide, foot - horizon); g.clip(); tile(horizon - eye, ink.ink, .28, 1.6); g.restore(); g.save(); g.beginPath(); g.rect(left, top, wide, roof - top); g.clip(); tile(roof - eye, ink.orange, .5, 5); g.restore();
  sharp(g, [[left - 9, roof + 22 * a], [right + 9, roof + 22 * a], [right + 9, roof], [left - 9, roof]], ink.orange, { angle: .05, gap: 7 });
  for (let x = left + 12 * a; x < right; x += 25 * a) pen(g, [[x - 8 * a, roof - 2 * a], [x, roof - 18 * a], [x + 8 * a, roof - 2 * a]], { colour: ink.red, width: 3.4 * a, twice: false, wob: .5 });
};
const corners = g => { const { left, wide } = bounds(); post(g, left, scale()); post(g, left + wide, scale()); };
const sides = (g, k, from, orb) => { // open bays between pillars, from that far out to the corners
  const { half } = bounds(), a = scale(), room = half - from, n = Math.max(1, Math.round(room / (170 * a))), w = room / n;
  for (const e of [-1, 1]) for (let i = 0; i < n; i++) { const [x0, x1] = [W / 2 + e * (from + i * w), W / 2 + e * (from + (i + 1) * w)].sort((p, q) => p - q); opening(g, x0, x1, horizon - 218 * a, horizon - 40 * a, k, orb && e > 0 && !i); }
  for (let i = 0; i < n; i++) for (const e of [-1, 1]) post(g, W / 2 + e * (from + i * w), a);
};

const west = {
  fixed(g, k, lamp) {
    const { a, guards, nataraja: dance } = spots(), cx = W / 2; shell(g, k, 0); sides(g, k, Math.max(190 * a, W * .23));
    at(g, [cx, horizon], a, () => { // the doorway, dark within
      bar(g, 0, 0, 226, 8, ink.orange, { angle: .1 }); bar(g, 0, -8, 206, 236, ink.red, { gap: 7 }); bar(g, 0, 0, 184, 222, ink.gold, { gap: 7 }); fill(g, [[-84, 0], [-84, -212], [84, -212], [84, 0]], night ? '#1a0f24' : '#3a1c3f'); pen(g, [[-84, 0], [-84, -212], [84, -212], [84, 0]].flatMap(q => [q, q]), { width: 2.6, wob: .5 });
      linga(g); for (let x = -78; x <= 78; x += 13) { const y = -208 + (1 - (x / 78) ** 2) * 14; pen(g, [[x - 5, y], [x, y + 11], [x + 5, y]], { colour: '#2fa56f', width: 5, wob: .4, twice: false }); fill(g, ring(x + 6, y + 1, 3.4, 7), ink.gold); } // mango leaves and marigolds
      for (const x of [-64, -44, 44]) { pen(g, [[x, -206], [x, -190], [x, -172]], { colour: ink.gold, width: 1.5, twice: false }); fill(g, curve([[x - 6, -172], [x + 6, -172], [x, -165]]), ink.gold); lamp(g, x, -174, 1.15); }
    });
    guards.forEach((spot, i) => at(g, spot, a * 1.02, () => guard(g, i ? -1 : 1))); at(g, dance, folk() * (W < 640 ? .92 : 1.15), () => nataraja(g, lamp));
  },
  moving(g, k, lamp) {
    const t = clock, s = folk(), { a, lamps, priest, singers, dancer: dance, devotees } = spots();
    at(g, priest, a * .92, () => { const cloth = curve([[-13, 0], [-14, -46], [14, -46], [13, 0]]); fill(g, cloth, '#fffaf0'); pen(g, cloth, { close: true, width: 2, colour: '#2b1d5e' }); pen(g, [[0, -44], [2, -24], [0, -4]], { colour: ink.red, width: 2, twice: false }); person(g, 0, -48, 'chola', t, { colour: 'gold', hail: true, big: 1 }); const x = 21 + Math.sin(t * 5) * 1.2, y = -86 + Math.sin(t * 2.2) * 1.3; pen(g, [[x - 6, y], [x, y + 3], [x + 6, y]], { colour: ink.gold, width: 4, wob: .2 }); lamp(g, x, y - 1, 1.5); });
    for (const spot of lamps) at(g, spot, a * .9, () => lampStand(g, lamp)); at(g, dance, s * 1.02, () => dancer(g, t));
    at(g, singers, s * .88, () => { seated(g, -82, -34, t + 4, { colour: 'mint', plays: 'flute' }); seated(g, -24, -36, t, { colour: 'violet', sings: true }); seated(g, 30, -36, t + 1, { colour: 'red', sings: true }); seated(g, 88, -32, t + 2.4, { colour: 'gold', plays: 'vina' }); seated(g, -58, 2, t + 2, { colour: 'orange', plays: 'udukkai' }); seated(g, 2, 4, t + .5, { colour: 'teal', sings: true }); seated(g, 64, 4, t + 3, { colour: 'pink', plays: 'mattalam' }); });
    at(g, devotees, s * .9, () => { const wide = Math.min(W / s / .9, 900), n = Math.max(5, Math.round(wide / 92)), tones = ['pink', 'red', 'gold', 'violet', 'mint', 'orange']; for (let i = 0; i < n; i++) devotee(g, (i - (n - 1) / 2) * wide / n, 12 + i % 2 * 7, t, tones[i % 6], i % 2); });
    const age = still.matches ? 4 : clock - arrived, wide = W >= 640; if (age < 16) drawNote(g, k, age, Math.max(0, age - 15), 1, 'ஓம் நமசிவாய', 'Om Namasivaya', { cx: W / 2, y: wide ? Math.max(50, horizon - 250 * a - 62) : 92, room: W * (wide ? .2 : .6) });
  },
};
const north = { // the painted wall
  fixed(g, k) { shell(g, k, 1); corners(g); drawMurals(g); },
  moving(g, k, lamp) { const { a } = spots(), s = folk(), [edge, , w] = muralBox(2), offset = Math.min(W * .44, edge - W / 2 + w / 2 + 23); for (const e of [-1, 1]) at(g, [W / 2 + e * offset, floor(.28)], a * .9, () => lampStand(g, lamp)); for (const [x, tone, woman] of [[-.17, 'teal', 0], [-.05, 'pink', 1], [.1, 'gold', 0], [.22, 'red', 1]]) at(g, [W * (.5 + x), floor(.86)], s, () => devotee(g, 0, 0, clock, tone, woman)); },
};
const east = { // the way in: Nandi, and Rajaraja's gateway across the courtyard, where the sun and moon rise
  fixed(g, k) { const { a } = spots(), w = Math.min(176 * a, W * .46), c = W / 2; shell(g, k, 2); sides(g, k, Math.max(226 * a, W * .3)); opening(g, c - w, c + w, horizon - 222 * a, horizon, k, true); at(g, [c - 62 * a, horizon - 12 * a], a * 1.05, () => gateway(g)); for (const e of [-1, 1]) post(g, c + e * w, a); },
  moving(g, k, lamp) { const { a, lamps, nandi: spot } = spots(); for (const [x] of lamps) at(g, [W / 2 + (x - W / 2) * (W < 640 ? 2 : 1.5), floor(.16)], a * .9, () => lampStand(g, lamp)); at(g, spot, folk() * 1.35, () => nandi(g, clock)); },
};
// The opening of Rajaraja's own praise, as it begins his inscriptions here; modern letters stand in for the old ones.
const PRAISE = ['ஸ்வஸ்திஸ்ரீ திருமகள் போலப் பெருநிலச் செல்வியும்', 'தனக்கேயுரிமை பூண்டமை மனக்கொளக்', 'காந்தளூர்ச் சாலை கலமறுத்தருளி'];
const south = { // the carved wall
  fixed(g, k) {
    const { a, karanas, letters } = spots(), n = W < 640 ? 4 : 5, w = Math.min(84 * a, W * .92 / n); shell(g, k, 3); corners(g);
    for (let i = 0; i < n; i++) { const x = karanas[0] + (i - (n - 1) / 2) * w; at(g, [x, karanas[1]], a, () => { bar(g, 0, 0, w / a - 6, 112, night ? '#6d6088' : '#d9cfe6', { gap: 8 }); g.scale(i % 2 ? -.88 : .88, .88); g.translate(0, -8); dancer(g, i * 1.7, true); }); }
    const wide = Math.min(W * .94, 470 * a); at(g, letters, 1, () => { bar(g, 0, 0, wide, 98 * a, night ? '#6d6088' : '#d9cfe6', { angle: .1, gap: 9 }); g.textAlign = 'center'; g.fillStyle = night ? ink.ink : '#4a3b66'; const px = Math.min(21 * a, wide / 21); g.font = px + 'px Kavivanar'; PRAISE.forEach((text, i) => g.fillText(text, 0, (-70 + i * 27) * a)); g.textAlign = 'left'; });
  },
  moving(g, k, lamp) { const { a, king, lamps } = spots(), s = folk(); at(g, [lamps[0][0], floor(.2)], a * .9, () => lampStand(g, lamp)); at(g, king, s * 1.15, () => drawKing(g, k, clock, -.6, 0)); },
};

const WALLS = [west, north, east, south], lit = WALLS.map(() => [lampSet(), lampSet()]); // lamps on the building, and those redrawn with the people
export const drawFixed = (g, wall, k) => { const [set] = lit[wall]; set.clear(g); WALLS[wall].fixed(g, k, set.lamp); };
export const drawMoving = (g, wall, k) => { const [set, carried] = lit[wall]; carried.clear(g); sow(3700 + k * 17); WALLS[wall].moving(g, k, carried.lamp); set.light(g, clock, true); carried.light(g, clock, true); };
