// Oil lamps: placed while a scene is drawn, then lit over it, flickering.
import { night, size } from './stage.js';
import { curve, fill, ring } from './hand.js';

export const lampSet = () => {
  const lamps = []; let back = null; // back: from the canvas to where its scene is drawn
  return {
    clear(g) { lamps.length = 0; back = g.getTransform().inverse(); },
    lamp(g, x, y, big = 1) { const p = back.multiply(g.getTransform()).transformPoint({ x, y }); lamps.push([p.x, p.y, big]); },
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
