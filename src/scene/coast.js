import { D, W, horizon, ink, night, size } from '../engine/stage.js';
import { clock } from '../story.js';
import { crayon, curve, fill, near, pen, ring, rnd, sow } from '../engine/hand.js';
import { drawTemple } from './temple.js';

// The Kaveri delta, flat and green: Nagapattinam's port to the south (left), the river mouth,
// and Thanjavur (really some 80 km inland) drawn close, to the right. x is a share of the width.
const lamps = []; // filled in as the coast is drawn; they flicker after dark

export const lamp = (g, x, y, big = 1) => { const m = g.getTransform(); lamps.push([(m.a * x + m.c * y + m.e) / D, (m.b * x + m.d * y + m.f) / D, big]); };

const drawPalm = (g, x, y, tall, lean) => {
  const tx = x + lean, ty = y - tall; pen(g, [[x, y], [x + lean * .3, y - tall * .5], [tx, ty]], { width: 2.4, wob: .5 });
  [-2.95, -2.4, -1.7, -1.1, -.4, .15].forEach(a => pen(g, [[tx, ty], [tx + Math.cos(a) * 9, ty + Math.sin(a) * 8 - 2], [tx + Math.cos(a) * 18, ty + Math.sin(a) * 9 + 5]], { colour: ink.mint, width: 3, wob: .6 }));
};

const block = (g, x, y, w, h, colour, opts) => { const b = [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]]; crayon(g, b, colour, { gap: 4.5, width: 3.5, slip: 1, ...opts }); pen(g, [...b, b[0]].flatMap(q => [q, q]), { width: 1.5, wob: .4 }); };

const pane = (g, x, y, w = 3.4, h = 5) => { fill(g, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]], night ? ink.gold : ink.plum); if (night) lamp(g, x, y - h / 2, .95); };

const house = (g, x, y, w, h, wall, roof) => {
  block(g, x, y, w, h, wall); const top = [[x - w / 2 - 4, y - h + 1], [x - w / 4, y - h - 10], [x + w / 4, y - h - 10], [x + w / 2 + 4, y - h + 1]];
  crayon(g, top, roof, { angle: 1.3, gap: 4, width: 3.2, slip: 1 }); pen(g, [...top, top[0]].flatMap(q => [q, q]), { width: 1.6, wob: .4 });
  for (let a = x - w / 2 + 6; a < x + w / 2 - 3; a += 9) pane(g, a, y - h * .3);
};

const gate = (g, x, y, w, tiers) => { // a gopuram, with its barrel roof
  block(g, x, y, w, 13, ink.gold); fill(g, [[x - 3, y], [x + 3, y], [x + 3, y - 9], [x - 3, y - 9]], night ? ink.gold : ink.plum); y -= 13;
  for (let i = 0; i < tiers; i++) { w *= .86; block(g, x, y, w, 7.5, [ink.pink, ink.teal, ink.orange][i % 3], { angle: .6 }); if (night) { pane(g, x, y - 2, 2.6, 3.6); } y -= 7.5; }
  const cap = curve([[x - w / 2 - 1, y], [x - w / 2, y - 7], [x, y - 9], [x + w / 2, y - 7], [x + w / 2 + 1, y]]); crayon(g, cap, ink.red, { gap: 4, width: 3, slip: .6 }); pen(g, cap, { close: true, width: 1.7, wob: .3 });
  [-.3, 0, .3].forEach(a => pen(g, [[x + a * w, y - 8], [x + a * w, y - 11], [x + a * w, y - 14]], { colour: ink.gold, width: 2.4, wob: .2 }));
};

export const drawCoast = (g, k) => {
  lamps.length = 0; const u = size, slim = W < 640;
  const land = (a, b, high) => { // low ground, with a line of sand at the water
    const q = []; for (let i = 0; i <= 14; i++) { const t = i / 14; q.push([W * (a + (b - a) * t), horizon + 5 - Math.min(1, Math.min(t, 1 - t) * 9) * (high + Math.sin(i * 1.9 + a * 9) * 1.2) * u]); }
    crayon(g, q, ink.mint, { angle: .25, gap: 6 * u, width: 4.5 * u, slip: 1.5 }); pen(g, q, { width: 1.8, wob: .7 });
    pen(g, [[W * a + 4, horizon + 4], [W * (a + b) / 2, horizon + 3], [W * b - 4, horizon + 4]], { colour: ink.gold, width: 5 * u, wob: .8, twice: false });
  };
  const on = (x, up, scale, draw) => { g.save(); g.translate(W * x, horizon - up * u); g.scale(u * scale, u * scale); draw(); g.restore(); };
  sow(80 + k); // a far line of palm groves
  for (let i = 0; i < 60; i++) { const x = .03 + i * .0158; if (x > .4 && x < .53) continue; const a = W * x, b = horizon - 6 * u; pen(g, [[a - 7 * u, b], [a - 3 * u, b - (7 + i * 7 % 5) * u], [a + 3 * u, b - (8 + i * 5 % 6) * u], [a + 8 * u, b]], { colour: i % 3 ? ink.mint : ink.teal, width: 4 * u, wob: 1, twice: false, alpha: .75 }); }
  land(.02, .415, 9); land(.515, .985, 12);
  sow(95 + k);
  on(.1, 5, slim ? .8 : 1, () => { // Nagapattinam: the Chudamani Vihara, warehouses, masts
    house(g, -42, 0, 34, 12, ink.gold, ink.orange); if (!slim) house(g, 92, 0, 40, 13, ink.pink, ink.red);
    let y = 0; [[34, 19], [28, 16], [22, 14]].forEach(([w, h], i) => { block(g, 0, y, w, h, i % 2 ? ink.orange : ink.red, { angle: i % 2 ? .7 : -.7 }); [-.25, .25].forEach(a => pane(g, a * w, y - h * .3, 3.6, 7)); y -= h; pen(g, [[-w / 2 - 4, y], [0, y - 1], [w / 2 + 4, y]], { width: 2.6, wob: .3 }); });
    const top = curve([[-9, y], [-6, y - 9], [0, y - 15], [6, y - 9], [9, y]]); crayon(g, top, ink.gold, { gap: 4, slip: .6 }); pen(g, top, { close: true, width: 1.8, wob: .3 }); pen(g, [[0, y - 14], [0, y - 19], [0, y - 24]], { width: 1.8, wob: .2 }); if (night) lamp(g, 0, y - 25, 1);
    house(g, 40, 0, 38, 12, ink.gold, ink.orange);
    if (!slim) drawPalm(g, 128, 1, 34, 9); drawPalm(g, -70, 1, 32, -8);
  });
  on(slim ? .33 : .29, 4, slim ? .7 : 1, () => { // boats drawn up by the river mouth
    drawPalm(g, 62, 0, 36, 10); drawPalm(g, 78, 1, 27, 6); house(g, 22, 0, 30, 11, ink.pink, ink.orange);
    [[-22, ink.violet], [-50, ink.red]].forEach(([x, colour]) => { const b = curve([[x - 15, -8], [x, -4], [x + 15, -8], [x + 8, 3], [x - 8, 3]]); crayon(g, b, colour, { gap: 4, slip: .8 }); pen(g, b, { close: true, width: 1.7, wob: .3 }); pen(g, [[x, -5], [x, -20], [x, -34]], { width: 1.8, wob: .3 }); if (night) lamp(g, x, -35, .7); });
  });
  sow(120 + k); // the Kaveri, opening to the sea
  for (let i = 0; i < 5; i++) { const v = i / 5; pen(g, [[W * (.447 - v * .03), horizon - 7 * u + v * 11 * u], [W * .465, horizon - 8 * u + v * 11 * u], [W * (.483 + v * .03), horizon - 7 * u + v * 11 * u]], { colour: i % 2 ? ink.teal : ink.blue, width: 3 * u, wob: .8, twice: false }); }
  sow(140 + k); // Thanjavur: its town around the Big Temple
  if (night) { const x = W * .875, y = horizon - 70 * u, glow = g.createRadialGradient(x, y, 10, x, y, 190 * u); glow.addColorStop(0, '#ffb54a80'); glow.addColorStop(.5, '#ff8a3d33'); glow.addColorStop(1, '#ff8a3d00'); g.fillStyle = glow; g.fillRect(x - 200 * u, y - 200 * u, 400 * u, 200 * u + horizon - y + 40 * u - 40 * u); }
  const town = slim ? .68 : 1.12;
  if (!slim) on(.622, 10, .95, () => { house(g, 0, 0, 24, 19, ink.pink, ink.orange); house(g, 112, 0, 26, 17, ink.gold, ink.red); });
  if (night) for (let x = .53; x < .975; x += slim ? .03 : .0135) lamp(g, W * x, horizon - 1 * u, .75); // a row of lamps at the water's edge
  if (night) for (let x = .035; x < .4; x += slim ? .05 : .027) lamp(g, W * x, horizon - 1 * u, .6);
  on(.578, 8, town, () => { drawPalm(g, -32, 1, 30, -8); house(g, 0, 0, 32, 12, ink.gold, ink.orange); if (!slim) house(g, 38, 0, 30, 15, ink.pink, ink.red); });
  if (!slim) on(.665, 9, town, () => { gate(g, 0, 0, 30, 3); house(g, 30, 0, 26, 11, ink.gold, ink.orange); });
  on(.795, 12, town, () => { gate(g, slim ? 8 : 4, 0, 32, 4); if (!slim) house(g, -32, 0, 28, 13, ink.gold, ink.red); });
  on(.95, 9, town, () => { house(g, 0, 0, 30, 13, ink.pink, ink.orange); drawPalm(g, 24, 1, 34, 8); });
  on(.875, 10, .82, () => drawTemple(g));
};

export const drawLamps = g => { // flames after dark, and their light on the water
  if (!night) return;
  lamps.forEach(([x, y, big], i) => {
    const f = (.8 + .2 * Math.sin(clock * (3 + i % 5) + i * 2)) * big * size, glow = g.createRadialGradient(x, y, 0, x, y, 11 * f);
    glow.addColorStop(0, '#ffd977cc'); glow.addColorStop(.35, '#ffad4455'); glow.addColorStop(1, '#ff8a3d00'); g.fillStyle = glow; g.fillRect(x - 12 * f, y - 12 * f, 24 * f, 24 * f);
    fill(g, ring(x, y, 1.6 * f, 6), '#fff6d0');
  });
};

export const drawShine = (g, k, afloat) => {
  if (!night) return;
  [[.1, 5, 50], [.3, 3, 40], [.58, 4, 44], [.665, 4, 40], [.795, 5, 46], [.875, 9, 70], [.95, 4, 36]].forEach(([x, rows, wide], n) => { for (let i = 0; i < rows; i++) {
    sow(400 + n * 31 + i * 7 + k); const w = wide * size * (1 - i / rows * .5) * (.7 + rnd() * .5), a = W * x + near(9) + Math.sin(clock * 1.6 + i + n) * 4, y = horizon + (9 + i * 8.5) * size;
    pen(g, [[a - w / 2, y], [a, y + 1.5], [a + w / 2, y]], { colour: i % 3 ? ink.gold : ink.orange, width: (4.2 - i * .2) * size, wob: .8, twice: false, alpha: 1 - i / (rows + 3) });
  } });
  for (let i = 0; i < afloat; i++) { // little oil lamps set afloat
    const x = W * (.53 + (i * .0413 + clock * .0011) % .43), y = horizon + (13 + i * 17 % 37) * size + Math.sin(clock * 1.4 + i * 2) * 1.5, q = 4.6 * size, glow = g.createRadialGradient(x, y - q, 0, x, y - q, q * 4.2);
    glow.addColorStop(0, '#ffd977cc'); glow.addColorStop(.3, '#ffad4455'); glow.addColorStop(1, '#ff8a3d00'); g.fillStyle = glow; g.fillRect(x - q * 4.2, y - q * 5.2, q * 8.4, q * 8.4);
    fill(g, [[x - q, y - 1], [x + q, y - 1], [x + q * .5, y + q * .6], [x - q * .5, y + q * .6]], ink.orange); fill(g, curve([[x - q * .35, y - 1], [x, y - q * 1.5], [x + q * .35, y - 1]]), '#fff0b8');
  }
};
