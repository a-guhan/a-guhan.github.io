import { H, W, ink } from '../engine/stage.js';
import { crayon, pen, ring, sow } from '../engine/hand.js';

// hi
export const drawWord = (g, k, done) => {
  const s = Math.min(H * .3, W * .24) / 100, x = W * .11, y = H * .11, at = (a, b) => [x + a * s, y + b * s];
  const strokes = [
    [[8, 0], [7, 22], [9, 45], [6, 72], [8, 100]],
    [[8, 70], [16, 52], [30, 44], [42, 52], [45, 70], [44, 86], [48, 100]],
    [[74, 46], [72, 64], [74, 82], [73, 100]],
  ].map(l => l.map(p => at(...p)));
  const part = (l, i) => { const t = Math.max(0, Math.min(1, done * 3.6 - i)); if (t <= 0) return null; const n = t * (l.length - 1), f = Math.floor(n), o = l.slice(0, f + 1); if (f < l.length - 1) o.push([l[f][0] + (l[f + 1][0] - l[f][0]) * (n - f), l[f][1] + (l[f + 1][1] - l[f][1]) * (n - f)]); return o.length > 1 ? o : null; };
  [[ink.teal, 5, 4, 17], [ink.gold, -4, 2, 17], [ink.red, 0, 0, 15]].forEach(([colour, dx, dy, w], j) => {
    g.save(); g.translate(dx * s, dy * s); sow(200 + j * 9 + k);
    strokes.forEach((l, i) => { const p = part(l, i); if (p) pen(g, p, { colour, width: w * s, wob: 1, twice: false }); });
    g.restore();
  });
  sow(260 + k);
  strokes.forEach((l, i) => { const p = part(l, i); if (p) pen(g, p.map(([a, b]) => [a - 2 * s, b]), { width: 2, wob: 2 }); });
  if (done > .9) { const [a, b] = at(75, 20); crayon(g, ring(a, b, 11 * s, 18), ink.violet, { gap: 4 * s, width: 3.5 * s, tint: .5 }); pen(g, ring(a, b, 12 * s, 10), { close: true, width: 2, wob: 1.5 }); }
};

// the sky tells the story
const letters = text => [...new Intl.Segmenter('ta', { granularity: 'grapheme' }).segment(text)].map(p => p.segment); // whole Tamil letters, vowel signs attached

let inked = false;
export const writeNow = () => { inked = true; }; // once the handwriting has loaded

export const drawNote = (g, k, age, gone, way, TAMIL, ENGLISH, place) => { // age: seconds since the line began; gone: 0 to 1 as the wind takes it
  if (!inked || gone >= 1) return;
  const slim = W < 640, cx = place?.cx ?? W * (slim ? .5 : .655), room = place?.room ?? W * (slim ? .86 : .54);
  const fit = (text, most, share) => { g.font = '100px Kavivanar'; return Math.min(most, room * share / g.measureText(text).width * 100); };
  const big = fit(TAMIL, H * .1, 1), small = fit(ENGLISH, big * .6, .8), y = place?.y ?? H * (slim ? .33 : .148);
  const write = (text, px, base, start, gap, colour, shadow) => {
    g.font = px + 'px Kavivanar';
    const wide = g.measureText(text).width, all = letters(text); let x = cx - wide / 2;
    all.forEach((ch, i) => {
      const t = Math.max(0, Math.min(1, (age - start - i * gap) / .45)), e = 1 - (1 - t) ** 3;
      const late = i / all.length * .5, off = Math.max(0, Math.min(1, (gone - (way > 0 ? .5 - late : late)) / .5)); // letters blow off one by one
      if (ch !== ' ' && t > 0 && off < 1) {
        g.save();
        g.translate(x + off * off * 90 * way, base + Math.sin((x - cx) / wide * 5 + age * 1.4) * px * .08 + (1 - e) * px * .5 - off * px * .9);
        g.rotate(Math.sin(i * 2.1 + k * .9) * .025 + off * way * .5);
        g.globalAlpha = e * (1 - off);
        if (shadow) { g.fillStyle = ink.gold; g.fillText(ch, -px * .045, px * .02); g.fillStyle = ink.teal; g.fillText(ch, px * .05, px * .045); }
        g.fillStyle = colour; g.fillText(ch, 0, 0);
        g.restore();
      }
      x += g.measureText(ch).width;
    });
    return wide;
  };
  const wide = write(TAMIL, big, y, .1, 1.5 / letters(TAMIL).length, ink.red, true);
  write(ENGLISH, small, y + big * .9, .9, .035, ink.ink, false);
  const t = Math.max(0, Math.min(1, (age - 1.7) / .8)), pts = []; // a wave to underline it
  sow(700 + k);
  for (let a = -wide * .28; a <= wide * (.56 * t - .28); a += 6) pts.push([cx + a * way, y + big * 1.22 + Math.sin(a / 11 + age * 2) * big * .05]);
  if (t > 0 && pts.length > 2) pen(g, pts, { colour: ink.violet, width: big * .07, wob: .6, twice: false, alpha: Math.max(0, 1 - gone * 2) });
};
