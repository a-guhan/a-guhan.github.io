// What is happening: whose voyage is being told, how far along it is, and where the ship lies.
import { VOYAGES } from './data/voyages.js';
import { W, size, still } from './engine/stage.js';

export const REACH = 275; // half the length of a ship's drawing
export let trip = VOYAGES[0], clock = 0, ship = null, beat = 0, struck = -9; // struck: when the bell last rang
export let called = null; // a voyage someone asked for, while the present one fades
export let place = 'shore', arrived = -9; // where we are, 'shore' or 'shrine' (inside the temple), and when we came
let dawn = 0, rest = 4, heading = Math.random() < .5 ? 1 : -1, queue = VOYAGES.slice(1);

export const now = () => still.matches ? trip.pose ?? trip.stops + 2.5 : clock - dawn; // seconds into this voyage
export const tick = seconds => { clock += seconds; if (place !== 'shore') dawn += seconds; }; // the voyage waits while we are inside
export const go = to => { if (to !== place) { place = to; arrived = clock; } };
export const mood = () => place === 'shrine' ? 'shrine' : trip.mood;
export const calledFade = () => called ? Math.max(0, 1 - (clock - called.at) / .7) : 1;
export const departureFade = () => Math.min(1, Math.max(0, (trip.gone - now()) / (trip.gone - trip.leaves)));
export const voyageMusic = () => {
  if (place !== 'shore' || still.matches) return 1;
  const coming = Math.min(1, Math.max(0, (now() - trip.comes) / 2.5));
  return coming * departureFade() * calledFade();
};
export const setBeat = n => { beat = n; };
export const strike = () => { struck = clock; };
export const call = (voyage, near = false) => { go('shore'); called = { trip: voyage, at: clock, near }; }; // near: already coming in to anchor

const next = () => { // visit everyone once before starting another round
  if (!queue.length) queue = VOYAGES.slice();
  const choices = queue.filter(v => v !== trip);
  return choices[Math.floor(Math.random() * choices.length)];
};
const begin = v => {
  queue = queue.filter(visit => visit !== v);
  trip = v; dawn = clock; rest = 1.5 + Math.random() * 4; heading = v.from ? -v.from : Math.random() < .5 ? 1 : -1;
};

export const steer = () => { // in from the side, a halt, then onward (or home)
  if (place !== 'shore') return;
  if (called && (still.matches || clock - called.at > .7)) { begin(called.trip); if (called.near) dawn = clock - trip.stops + 3; called = null; }
  if (!still.matches && now() > trip.gone + rest) begin(next());
  const t = now();
  if (trip.fleet) return void (ship = null); // the festival brings its own
  const out = REACH * size + 5, from = heading > 0 ? -out : W + out, stop = W * .47, home = trip.from && trip.kind !== 'thoni', to = home ? from : W - from;
  if (still.matches) return void (ship = { way: heading, x: stop, rowing: 0 });
  if (t < trip.comes || t > trip.gone) return void (ship = null);
  if (t < trip.stops) { const u = (t - trip.comes) / (trip.stops - trip.comes); ship = { way: heading, x: from + (stop - from) * (1 - (1 - u) ** 1.7), rowing: Math.min(1, (1 - u) * 5) }; return; }
  const u = Math.max(0, (t - trip.leaves) / (trip.gone - trip.leaves));
  ship = { way: home && t > trip.leaves ? -heading : heading, x: stop + (to - stop) * u ** 1.7, rowing: Math.min(1, u * 8) };
};
