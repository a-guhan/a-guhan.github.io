// Oil lamps: placed while a scene is drawn, then lit over it, flickering.
import { D, night, size } from './stage.js';
import { curve, fill, ring } from './hand.js';

export const lampSet = () => {
  const lamps = [];
  return {
    clear() { lamps.length = 0; },
    lamp(g, x, y, big = 1) { const m = g.getTransform(); lamps.push([(m.a * x + m.c * y + m.e) / D, (m.b * x + m.d * y + m.f) / D, big]); },
    light(g, t, byDay = false) { // temple lamps burn all day; the town's only after dark
      if (!night && !byDay) return;
      lamps.forEach(([x, y, big], i) => {
        const f = (.8 + .2 * Math.sin(t * (3 + i % 5) + i * 2)) * big * size, glow = g.createRadialGradient(x, y, 0, x, y, 11 * f);
        glow.addColorStop(0, '#ffd977cc'); glow.addColorStop(.35, '#ffad4455'); glow.addColorStop(1, '#ff8a3d00'); g.fillStyle = glow; g.fillRect(x - 12 * f, y - 12 * f, 24 * f, 24 * f);
        if (byDay) fill(g, curve([[x - 2.6 * f, y], [x, y - 8 * f], [x + 2.6 * f, y], [x, y + 2 * f]]), night ? '#ffe39a' : '#ff8a1f');
        fill(g, ring(x, y, 1.6 * f, 6), '#fff6d0');
      });
    },
  };
};
