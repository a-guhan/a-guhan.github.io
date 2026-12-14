// Standing in the middle of the hall: which way we look, and where a point on a wall then falls on the screen.
// The hall is a square room. Wall 0 is west, with the sanctum; then, turning right, north, east and south.
import { H, W, still } from '../../engine/stage.js';

export const WEST = 0, NORTH = 1, EAST = 2, SOUTH = 3;
export const bounds = () => { const half = W * .56, eye = H * .42; return { half, eye, left: W / 2 - half, top: eye - eye * 1.43, wide: half * 2, tall: H * 1.43 }; }; // a wall's drawing, with room to spare above and below: in a corner it shrinks

let yaw = 0, speed = 0, goal = null, fresh = true;
const trim = a => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
export const gaze = () => yaw;
export const angleTo = wall => trim(yaw - wall * Math.PI / 2);
export const spin = (a, flick = 0) => { yaw = trim(yaw + a); speed = flick; goal = null; fresh = true; };
export const face = a => { speed = 0; fresh = true; if (still.matches) { yaw = trim(a); goal = null; } else goal = trim(a); };
export const quarter = way => // square to the next wall, left (-1) or right (1)
  face(Math.round((goal ?? yaw) / (Math.PI / 2) + way) * Math.PI / 2);
export const straight = () => { yaw = speed = 0; goal = null; fresh = true; };
export const settled = () => goal === null;
export const turned = () => { const was = fresh; fresh = false; return was; }; // has the view moved since this was last asked?
export const drift = seconds => { // glide on after a flick, or round to what was asked for
  if (goal !== null) { const left = trim(goal - yaw); fresh = true; if (Math.abs(left) < .004) { yaw = goal; goal = null; } else yaw = trim(yaw + left * (1 - Math.exp(-5 * seconds))); } else if (speed) { yaw = trim(yaw + speed * seconds); speed *= Math.exp(-3.2 * seconds); fresh = true; if (Math.abs(speed) < .02) speed = 0; }
};
// a box on a wall, [x, y, width, height] as if we faced it, to the same on the screen; null when it is out of sight
export const project = (wall, [x, y, w, h]) => {
  const { half, eye } = bounds(), from = Math.atan((x - W / 2) / half), to = trim(from - angleTo(wall)); if (Math.abs(to) > 1.2) return null;
  const s = Math.cos(from) / Math.cos(to), sx = W / 2 + half * Math.tan(to); return sx < -30 || sx > W + 30 ? null : [sx, eye + (y - eye) * s, w * s, h * s];
};
export const turnTo = (wall, x) => face(wall * Math.PI / 2 + Math.atan((x - W / 2) / bounds().half));
