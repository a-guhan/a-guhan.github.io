// Sound is made in the browser, not played from files. Browsers stay silent until the first click, tap or key.
import { gaze } from '../scene/shrine/look.js';
import { VOLUME } from '../data/music.js';
import { W } from '../engine/stage.js';
import { keep, recall } from '../engine/store.js';
import { clock, mood, place, ship, strike } from '../story.js';
import { $ } from '../ui/dom.js';

export let band = null;
let audio = null, starting = null, wanted = recall('sound') !== 'off', stroke = -1;
const speaker = $('sound'), tell = () => speaker.setAttribute('aria-pressed', heard());

export const heard = () => !!band && audio.state === 'running' && wanted;
export const toll = () => { strike(); if (heard()) band.bell(); };

const start = async () => {
  const { orchestra } = await import('./orchestra.js');
  band = orchestra(audio); band.mood(mood()); if (place === 'shrine') { band.turn(gaze()); band.cue('shrine'); } setInterval(() => heard() && band.play(), 400); audio.onstatechange = tell;
};
const listen = async () => {
  audio ??= new AudioContext(); const awake = audio.resume(); // asked again at every touch: a key like Escape does not count as one, and leaves it waiting
  starting ??= start().catch(() => { starting = null; }); await starting; await awake;
  if (band && wanted) band.fade(VOLUME, 2.5);
  tell();
};
speaker.addEventListener('click', () => {
  wanted = !heard(); keep('sound', wanted ? 'on' : 'off');
  if (wanted) return listen();
  speaker.setAttribute('aria-pressed', false); band.fade(0, .5); setTimeout(() => wanted || audio.suspend(), 600);
});
for (const kind of ['click', 'keydown']) addEventListener(kind, e => { if (!speaker.contains(e.target) && wanted && !heard()) listen(); });

export const row = () => { // once per pull of the oars, louder as the ship nears the middle
  const pull = Math.floor(clock * 2.6 / (Math.PI * 2)); if (pull === stroke) return; stroke = pull;
  if (!ship || ship.rowing < .4 || !heard()) return;
  const pan = Math.max(-.9, Math.min(.9, ship.x / W * 2 - 1)), near = Math.max(.15, 1 - Math.abs(pan) * .8);
  band.splash(pan, .16 * near, 520, .9); if (Math.random() < .2) band.creak(pan, .07 * near);
};
