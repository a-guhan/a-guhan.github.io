import { pen, shape } from '../../engine/hand.js';

export const mast = (g, x, y0, x1, y1, width = 4) => pen(g, [[x, y0], [(x + x1) / 2, (y0 + y1) / 2], [x1, y1]], { width, wob: .7 });

export const streamer = (g, x, y, t, colour) => { const f = [0, 1, 2, 3].map(i => [x - i * 10, y + Math.sin(i * 1.2 + t * 4) * i * 1.2]); shape(g, [...f, ...f.map(([a, b], i) => [a, b + 10 - i * 2.4]).reverse()], colour, { gap: 4, line: 1.6, slip: .8 }); };
