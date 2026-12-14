import { H, W, screen } from '../engine/stage.js';
import { crayon, fill, layer, pen, ring, rnd, sow } from '../engine/hand.js';
import { drawDolphin, drawMeteors, drawSailboat } from './home-figures.js';

const TAU = Math.PI * 2;
export const BOAT_DEPTH = 3;
const DOLPHIN_DEPTH = 5;
const blues = [
  ['#235e88', '#133a62'], ['#236b9c', '#123963'], ['#277fb3', '#143d6a'],
  ['#297eb3', '#0d3157'], ['#176a9e', '#0a315b'], ['#1b639d', '#092748'],
  ['#165f9b', '#081f42'], ['#134c84', '#051a36'], ['#103f73', '#06172e'],
];
const chop = (phase, r) => Math.sin(phase * 1.7 + r) * .24 + Math.sin(phase * 3.2 - r * 1.8) * .07;
const scale = () => Math.max(.7, Math.min(W / 880, H / 640, 1.3));
const depthOf = row => row / (blues.length - 1);
const level = row => H * (.425 + .57 * depthOf(row) ** 1.52);
let sky, surfaces, moonX;

export const paintNight = () => {
  sky = layer(W, H);
  const shade = sky.createLinearGradient(0, 0, 0, H * .46);
  shade.addColorStop(0, '#040b1d');
  shade.addColorStop(.59, '#0a2142');
  shade.addColorStop(1, '#315d82');
  sky.fillStyle = shade;
  sky.fillRect(0, 0, W, H);

  moonX = W * .64;
  const moonY = H * .194, radius = Math.min(W * .081, H * .069, 58);
  const light = sky.createRadialGradient(moonX, moonY, radius * .66, moonX, moonY, radius * 4.4);
  light.addColorStop(0, '#cde8ff6b'); light.addColorStop(.38, '#9fcef42d'); light.addColorStop(1, '#8fc4ff00');
  sky.fillStyle = light;
  sky.fillRect(moonX - radius * 4.5, moonY - radius * 4.5, radius * 9, radius * 9);

  sow(365);
  for (let i = 0; i < 54; i++) {
    const x = rnd() * W, y = (.022 + rnd() * .385) * H;
    if (Math.hypot(x - moonX, y - moonY) < radius * 1.35 || x < 170 && y < 70) continue;
    const r = .35 + rnd() * 1.05;
    pen(sky, [[x - r, y], [x + r, y - .7]], { colour: '#d9ecff', width: r, alpha: .18 + rnd() * .54, wob: .25, twice: false });
  }

  sow(1440);
  const disk = ring(moonX, moonY, radius, 56);
  const lightSide = sky.createRadialGradient(moonX - radius * .3, moonY - radius * .45, 0, moonX, moonY, radius * 1.1);
  lightSide.addColorStop(0, '#fff8e6'); lightSide.addColorStop(.6, '#edf1e7'); lightSide.addColorStop(1, '#9db9d0');
  fill(sky, disk, lightSide);
  crayon(sky, disk, '#83a4bf', { solid: false, gap: 5, width: 2, angle: -.65, tint: .04, alpha: .14 });
  for (let i = 0; i < 14; i++) {
    const a = rnd() * TAU, d = rnd() * radius * .76, r = (2 + rnd() * 9) * radius / 56;
    sky.globalAlpha = .035 + rnd() * .075;
    fill(sky, ring(moonX + Math.cos(a) * d, moonY + Math.sin(a) * d, r, 11, .72), '#516c93');
  }
  sky.globalAlpha = 1;

  sow(2224);
  surfaces = blues.map(([crest, trough], row) => {
    const y = level(row), span = 16 + depthOf(row) * 48;
    const tone = screen.createLinearGradient(0, y - span, 0, y + span * 1.9);
    tone.addColorStop(0, crest);
    tone.addColorStop(.36, crest);
    tone.addColorStop(1, trough);
    const count = Math.ceil(W / (row < 3 ? 35 : 43));
    const marks = Array.from({ length: count }, () => [rnd(), rnd(), rnd(), rnd()]);
    return { tone, marks };
  });
};

const breaker = (x, row, impact) => {
  if (!impact) return 0;
  const d = (x - impact.waveX) / (62 * scale()), depth = Math.max(0, 1 - Math.abs(row - BOAT_DEPTH) * .63);
  return 46 * scale() * impact.force * depth * Math.exp(-d * d);
};

export const swell = (x, time, row, impact) => {
  const q = depthOf(row), s = scale(), distance = (75 + q * 240) * s;
  const phase = x / distance * TAU + time * (1.05 + .64 * q) + row * 1.08;
  const group = Math.sin(x / (distance * 2.7) * TAU - time * .38 + row * .63);
  const wind = Math.sin(x / (distance * .72) * TAU + time * (1.8 + q) - .88 * row);
  const wave = (Math.sin(phase) + chop(phase, row) + wind * .22) * (.7 + .3 * group);
  return level(row) + wave * (3 + q ** 1.25 * 46) * s - breaker(x, row, impact);
};

const ridge = (x, length, count, time, row, impact, offset = 0) =>
  Array.from({ length: count + 1 }, (_, i) => {
    const at = x + length * i / count;
    return [at, swell(at, time, row, impact) + offset];
  });

const drawSurface = (row, time, impact) => {
  const s = scale(), depth = depthOf(row), { tone, marks } = surfaces[row];
  const edge = ridge(-16, W + 32, Math.max(45, Math.ceil(W / 13)), time, row, impact);
  fill(screen, [...edge, [W + 16, H], [-16, H]], tone);

  sow(2100 + row * 137);
  for (const [position, breadth, height, strength] of marks) {
    const x = (position * W - time * (7 + depth * 17) + strength * 43) % (W + 200);
    const start = x < -120 ? x + W + 200 : x;
    const w = (13 + breadth * (40 + depth * 128)) * s, offset = height * (11 + depth * 47) * s;
    const fold = ridge(start, w, 6, time, row, impact, offset);
    pen(screen, fold, { colour: strength < .45 ? '#061e3b' : '#8ebde0', width: (1 + strength * (2 + depth * 5)) * s,
      wob: .45 + depth, alpha: .12 + strength * .19, twice: false });
    if (height < .32 && strength > .63) {
      pen(screen, ridge(start + w * .12, w * .54, 4, time, row, impact, offset + 1), {
        colour: '#b1e4f5', width: (1.2 + depth * 2) * s, wob: 1 + depth, alpha: .28 + strength * .22, twice: false,
      });
    }
  }
  for (let i = 0; i < 16; i++) {
    const drift = Math.sin(time * (.9 + depth) + row * 4 + i * 1.47);
    const spread = (31 + depth * 198) * s;
    const x = moonX + (rnd() - .5) * spread + drift * (3 + depth * 7);
    const w = (3 + rnd() * (25 + depth * 57)) * s;
    const offset = (2 + rnd() * (12 + depth * 39)) * s;
    pen(screen, ridge(x - w / 2, w, 4, time, row, impact, offset), {
      colour: i % 4 ? '#8cc9ec' : '#e3f5f7', width: (1.1 + rnd() * (3 + depth * 2)) * s,
      alpha: (.19 + .19 * (1 - depth)) * (1 + .4 * drift), wob: 1.25, twice: false,
    });
  }
};

const spray = ({ age, waveX, x, y, force }, time) => {
  const s = scale();
  const wash = ridge(waveX - 35 * s, 73 * s, 12, time, BOAT_DEPTH + 1, { force, waveX }, -3);
  sow(536);
  if (force > .03) {
    pen(screen, wash, { colour: '#96cbe2', width: (3 + 5 * force) * s, alpha: force * .7, wob: 2.2, twice: false });
    pen(screen, wash, { colour: '#e2f3f7', width: 2.3 * s, alpha: force * .9, wob: 1.7, twice: false });
  }
  if (age < 0) return;
  sow(850);
  for (let i = 0; i < 36; i++) {
    const delay = rnd() * (i < 7 ? 0 : .24), vx = (-105 + rnd() * 167) * s, vy = (44 + rnd() * 205) * s;
    const t = age - delay, drop = (1 + rnd() * 2.6) * s, start = x + (rnd() - .3) * 25 * s;
    if (t < 0 || t > vy / (162 * s)) continue;
    const a = start + vx * t, b = y - vy * t + 161 * s * t * t;
    pen(screen, [[a - vx * .029, b + (vy - 322 * s * t) * .029], [a, b]], {
      colour: i % 3 ? '#d9f4fa' : '#75c7ea', width: drop, wob: .55, alpha: Math.max(0, 1 - t / 1.35), twice: false,
    });
  }
};

const dolphins = (cycle, time, impact) => {
  if (cycle === null) return;
  const s = scale(), travels = [[7.1, .54, 1.31, 1], [7.48, .45, 1.21, .8], [17, .17, 1.38, 1.12], [17.36, .075, 1.23, .8]];
  for (const [at, start, duration, size] of travels) {
    const u = (cycle - at) / duration;
    if (u < 0 || u > 1.63) continue;
    const distance = Math.max(78, Math.min(170, W * .15)), peak = 63 * s * size;
    if (u < 1) {
      const x = W * start + distance * u;
      const y = swell(x, time, DOLPHIN_DEPTH, impact) - 4 * peak * u * (1 - u) + 14 * s;
      drawDolphin({ x, y, angle: Math.atan2(4 * peak * (2 * u - 1), distance) * .73, size: size * s, motion: u });
    }
    const ripples = [[u, W * start], [u - 1, W * start + distance]];
    for (const [age, x] of ripples) {
      if (age < 0 || age >= .63) continue;
      const y = swell(x, time, DOLPHIN_DEPTH, impact), spread = (13 + age * 54) * s;
      sow(170);
      pen(screen, [[x - spread, y - 1], [x, y - 7 * s], [x + spread, y - 2]], {
        colour: '#c6e6f0', width: 2.4 * s, alpha: .75 * (1 - age / .63), wob: 1.25, twice: false,
      });
    }
  }
};

export const drawNightSea = (time, cycle, impact, vessel) => {
  screen.drawImage(sky.canvas, 0, 0, W, H);
  drawMeteors(cycle);
  for (let row = 0; row < blues.length; row++) {
    drawSurface(row, time, impact);
    if (row === BOAT_DEPTH) drawSailboat(vessel);
    if (row === DOLPHIN_DEPTH) dolphins(cycle, time, impact);
  }
  if (impact) spray(impact, time);
};
