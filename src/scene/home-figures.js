import { H, W, screen } from '../engine/stage.js';
import { crayon, curve, fill, pen, ring, sow } from '../engine/hand.js';

const line = (points, colour, width, extra = {}) =>
  pen(screen, points, { colour, width, twice: false, wob: .55, ...extra });

const sail = (shape, seam, light, shade) => {
  const fabric = curve(shape), tone = screen.createLinearGradient(-45, -65, 39, -23);
  tone.addColorStop(0, shade);
  tone.addColorStop(.43, light);
  tone.addColorStop(1, shade);
  fill(screen, fabric, tone);
  crayon(screen, fabric, '#3d6792', { solid: false, angle: -.7, gap: 5, width: 2.4, tint: .025, alpha: .15, slip: .3 });
  line(fabric, '#dbedf1', 1.45, { close: true });
  line(seam, '#5e849d', 1.05, { alpha: .63 });
};

export const drawSailboat = ({ x, y, angle, width, time, gust, wake }) => {
  if (x < -width || x > W + width) return;
  screen.save();
  screen.translate(x, y);
  screen.scale(width / 160, width / 160);

  sow(234);
  for (let i = 0; i < 4; i++) {
    const length = (31 + i * 12) * (.75 + wake * .25), drift = Math.sin(time * 1.6 + i * .9) * 3;
    line([[-47 - i * 13, 5 + i * 3], [-60 - length * .5, 8 + i * 3 + drift], [-58 - length, 7 + i * 5]],
      '#a7d9ee', 2 - i * .28, { alpha: .48 - i * .085 });
  }

  screen.rotate(angle);
  const wind = Math.sin(time * 1.36) * 3 + Math.sin(time * 2.28 + .8) * 2 + gust * 11;
  const mast = -11 + wind * .27;
  const aft = -65 - wind * .56;
  const foot = -24 - wind * .41;

  sow(841);
  line([[-65, -16], [-39, -56], [mast - 1, -113], [27, -56], [62, -18]], '#a7c9d8', 1.15, { alpha: .83 });
  line([[-8, -12], [-10, -64], [mast, -113]], '#142f4a', 4.7);
  line([[-9, -13], [-11, -65], [mast - 1, -112]], '#e1c9a0', 2);
  sail([[mast - 2, -108], [mast + 2, -56], [-15, -23], [aft, foot], [aft + 22 + wind * .35, -53], [mast - 23, -85]],
    [[mast - 7, -96], [mast - 14, -64], [aft + 15, foot - 5]], '#fff1d8', '#819fb0');
  sail([[mast + 4, -97], [mast + 23, -62], [49, -32 - wind * .3], [58, -21], [25 + wind * .53, -20], [8, -25], [mast + 7, -57]],
    [[mast + 8, -85], [mast + 23, -52], [40, -24]], '#eff8ef', '#71a0bc');
  line([[mast, -113], [mast - 9, -115 - wind * .16], [mast - 20, -112 + wind * .55], [mast - 31, -116 + wind * .8]],
    '#ee9d65', 2.6);
  line([[-15, -22], [aft + 2, foot]], '#d0ae83', 2.4);

  const hull = curve([[-72, -17], [-36, -11], [20, -10], [70, -20], [58, -5], [34, 7], [-33, 9], [-55, 3]]);
  const wood = screen.createLinearGradient(0, -18, 0, 11);
  wood.addColorStop(0, '#356584'); wood.addColorStop(.52, '#29485d'); wood.addColorStop(1, '#192f49');
  fill(screen, hull, wood);
  line(hull, '#132f47', 2.8, { close: true });
  line([[-70, -17], [-35, -11], [12, -11], [51, -15], [70, -20]], '#efcd97', 3.1);
  line([[-62, -10], [-34, -5], [9, -4], [47, -9], [60, -13]], '#b77062', 1.5);
  line([[-47, 1], [-23, 5], [14, 4], [39, 0]], '#79adc2', 1.2);
  [-39, -22, 29, 44].forEach(a => fill(screen, ring(a, -6.2, 1.7, 8), '#e9cfaa'));
  fill(screen, ring(24, -15, 3.5, 12), '#ffe9a8');
  line([[21, -12], [21, -18], [27, -18], [27, -12]], '#3d423f', 1.1);
  screen.restore();
};

export const drawMeteors = time => {
  if (time === null) return;
  const speed = Math.min(W * .23, 310);
  const trails = [[1.8, .22, .079, 1], [7.6, .84, .05, -1], [15.1, .36, .052, -1], [23.1, .71, .044, 1]];
  for (const [at, offset, height, direction] of trails) {
    const age = (time - at) / 1.24;
    if (age < 0 || age >= 1) continue;
    const tail = Math.min(age, .48), dx = speed * direction, dy = speed * .43;
    const x = W * offset + dx * age, y = H * height + dy * age;
    const alpha = Math.min(1, age * 7, (1 - age) * 4.7);
    const colour = screen.createLinearGradient(x - dx * tail, y - dy * tail, x, y);
    colour.addColorStop(0, '#a3d4ff00'); colour.addColorStop(.55, '#a2d2eb69'); colour.addColorStop(1, '#fff2cd');
    if (tail > 0) {
      sow(187);
      line([[x - dx * tail, y - dy * tail], [x, y]], colour, 2.1, { alpha, wob: .2 });
      line([[x - dx * tail * .38, y - dy * tail * .38], [x, y]], '#c2e8ff', 5.5, { alpha: .15 * alpha, wob: .25 });
    }
  }
};

export const drawDolphin = ({ x, y, angle, size, motion }) => {
  const flick = Math.sin(motion * 10) * 4, tip = -45 + Math.abs(flick) * .24;
  screen.save();
  screen.translate(x, y);
  screen.rotate(angle);
  screen.scale(size, size);
  sow(738);
  const body = curve([[tip, flick], [-33, -4], [-21, -10], [-7, -15], [13, -16], [28, -9],
    [32, -4], [43, -2], [44, 1], [32, 4], [21, 9], [0, 9], [-23, 5], [tip, flick + 2]]);
  const fin = curve([[-13, -10], [-6, -21], [6, -27], [10, -27], [2, -18], [4, -12]]);
  const fluke = curve([[tip + 4, flick], [tip - 7, flick - 8], [tip - 16, flick - 9], [tip - 10, flick - 2],
    [tip - 6, flick + 3], [tip - 13, flick + 9], [tip - 3, flick + 7]]);
  fill(screen, fin, '#375e7b');
  fill(screen, fluke, '#5c8ca8');
  const colour = screen.createLinearGradient(0, -17, 2, 10);
  colour.addColorStop(0, '#4a7694'); colour.addColorStop(.62, '#5f92ad'); colour.addColorStop(1, '#c0dee1');
  fill(screen, body, colour);
  line(body, '#22465e', 1.5, { close: true, wob: .35 });
  line([[-21, -8], [-4, -13], [11, -14], [27, -8]], '#b8deec', 1.9, { alpha: .65 });
  const flipper = curve([[9, 3], [3, 8], [-3, 14], [8, 13], [15, 9], [19, 5]]);
  fill(screen, flipper, '#386480');
  fill(screen, ring(25, -5, 1.5, 9), '#102d48');
  screen.restore();
};
