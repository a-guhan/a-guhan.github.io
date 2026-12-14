// The canvas everything is drawn on, its measurements and its colours. Others read these; only the functions here change them.
const DAY = { paper: '#ffffff', ink: '#2b1d5e', red: '#e8274b', orange: '#ff6a2b', gold: '#ffb31f', pink: '#ff7fb0', lilac: '#b79bff', violet: '#6b3df0',
  blue: '#1d4fe0', teal: '#00a9b8', mint: '#2fd0a5', plum: '#8a1f63', skin: '#b5683c', blend: 'multiply' };
const NIGHT = { paper: '#14102e', ink: '#f6efff', red: '#ff4567', orange: '#ff7a3d', gold: '#ffc441', pink: '#ff8fbc', lilac: '#8d74e8', violet: '#7f56ff',
  blue: '#3f6dff', teal: '#16bccb', mint: '#45e0b5', plum: '#b03a86', skin: '#c98254', blend: 'source-over' };

export const still = matchMedia('(prefers-reduced-motion: reduce)'), evening = matchMedia('(prefers-color-scheme: dark)');
export const canvas = document.querySelector('canvas'), screen = canvas.getContext('2d');

export let W = 0, H = 0, D = 1; // width and height in CSS pixels, and device pixels to each
export let size = 1, horizon = 0, line = 0; // scale of the figures, the far shore, and the ship's waterline
export let night = false, ink = DAY;

export const setNight = to => { night = to; ink = to ? NIGHT : DAY; };
export const resized = () => canvas.clientWidth !== W || canvas.clientHeight !== H;
export const measure = () => {
  W = canvas.clientWidth; H = canvas.clientHeight; D = Math.min(2, devicePixelRatio || 1);
  canvas.width = W * D; canvas.height = H * D; screen.setTransform(D, 0, 0, D, 0, 0);
  size = Math.max(.56, Math.min(1.1, W / 1050, H / 600)); horizon = Math.round(H * .61); line = horizon + (H - horizon) * .5;
};
