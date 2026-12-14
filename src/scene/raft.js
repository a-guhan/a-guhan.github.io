import { H, W, horizon, ink, size } from '../engine/stage.js';
import { clock } from '../story.js';
import { pen, sow } from '../engine/hand.js';
import { person } from './people.js';

// a kattumaram, logs tied together, fishing off the shore the whole time
export const raftAt = () => [W * (.2 + .05 * Math.sin(clock * .05)), horizon + (H - horizon) * .2 + Math.sin(clock * 1.7) * 1.5];

export const drawRaft = (g, k) => {
  const [x, y] = raftAt(), t = clock; g.save(); g.translate(x, y); g.scale(size * .62, size * .62); sow(12000 + k * 17);
  person(g, -26, -4, 'chola', t, { colour: 'red', big: 1.2 }); person(g, 26, -4, 'chola', t, { colour: 'teal', big: 1.2 }); pen(g, [[36, -20], [66, -48], [92, -58]], { width: 2.6 }); pen(g, [[92, -58], [94, -30], [92, 4]], { width: 1.2, twice: false }); pen(g, [[-34, -18], [-50, 0], [-62, 16]], { width: 4 });
  [[-3, ink.gold], [3, ink.orange], [9, ink.gold]].forEach(([b, colour], i) => { const l = [[-62 + i * 4, b], [0, b + 2], [58 - i * 2, b - 1], [72 - i * 3, b - 8]]; pen(g, l, { width: 9, wob: .4, twice: false }); pen(g, l, { colour, width: 6, wob: .4, twice: false }); });
  [-34, 32].forEach(a => pen(g, [[a, -6], [a + 2, 3], [a, 13]], { colour: ink.red, width: 3, wob: .4 })); g.restore();
};
