import { PROJECTS } from './data/projects.js';
import { H, W, canvas, measure, screen, still } from './engine/stage.js';
import { BOAT_DEPTH, drawNightSea, paintNight, swell } from './scene/home-sea.js';
import { surf } from './sound/surf.js';

const menu = document.querySelector('.projects');
const list = menu.querySelector('ul');
for (const { name, href, icon, newTab } of PROJECTS) {
  const item = document.createElement('li'), link = document.createElement('a'), image = document.createElement('img');
  link.href = href;
  if (newTab) {
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', name + ' (opens in a new tab)');
  }
  image.src = icon;
  image.alt = '';
  link.append(image, name);
  item.append(link);
  list.append(item);
}
addEventListener('pointerdown', event => { if (!menu.contains(event.target)) menu.open = false; });
menu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const sound = document.querySelector('#surf-sound');
let wanted = false, audio, sea;
sound.addEventListener('click', async () => {
  wanted = !wanted;
  sound.setAttribute('aria-pressed', wanted);
  if (!wanted) { sea?.fade(false); return; }
  try {
    audio ??= new AudioContext();
    sea ??= surf(audio);
    await audio.resume();
    sea.fade(wanted);
  } catch {
    wanted = false;
    sound.setAttribute('aria-pressed', 'false');
  }
});

const CROSSING = 26;
const LOOP = CROSSING + 2.6;
const HITS = [[5.2, .8], [12.9, 1], [20.5, .86]];
const limit = n => Math.max(0, Math.min(n, 1));
let elapsed = 0, waterTime = 0, last = null, lastHit = null, frame = 0;

const boatWidth = () => Math.max(185, Math.min(292, W * .31));
const heading = time => {
  const width = boatWidth(), progress = limit(time / CROSSING);
  return -width * .62 + (W + width * 1.24) * (progress - .018 * Math.sin(progress * Math.PI * 4));
};

const impactAt = time => {
  const hit = HITS.find(([at]) => time >= at - .86 && time < at + 1.45);
  if (!hit) return null;
  const [at, power] = hit, age = time - at, x = heading(at) + boatWidth() * .34;
  const force = power * (age < 0 ? limit(1 + age / .86) ** 1.65 : Math.exp(-age * 2.4));
  const y = swell(x, waterTime - age, BOAT_DEPTH, { waveX: x, force: power });
  return { at, age, x, y, waveX: x - age * 96, force, power };
};

const draw = () => {
  if (!W || !H) return;
  const impact = still.matches ? null : impactAt(elapsed);
  const x = still.matches ? W * .44 : heading(elapsed);
  const width = boatWidth(), edge = width * .28;
  const bow = swell(x + edge, waterTime, BOAT_DEPTH, impact), stern = swell(x - edge, waterTime, BOAT_DEPTH, impact);
  const roll = Math.atan2(bow - stern, edge * 2);
  const kick = impact && impact.age >= 0 ? Math.sin(impact.age * 9 + .8) * Math.exp(-impact.age * 3.4) : 0;
  const wake = limit(.42 + Math.abs(roll) * 2.8 + Math.abs(kick) * .55);
  drawNightSea(waterTime, still.matches ? null : elapsed, impact, {
    x, y: (bow + stern) / 2 - 6 * kick, angle: roll * .88 - .18 * kick, width, time: waterTime, gust: impact?.force ?? 0, wake,
  });

  if (wanted) {
    const seaX = W * .32;
    const before = swell(seaX, waterTime - .16, 6), after = swell(seaX, waterTime, 6);
    const lift = limit(.52 + (before - after) * .057);
    sea?.follow(lift, limit(.18 + Math.abs(roll) * 1.5 + (impact?.force ?? 0) * .7));
  }
  if (!impact) lastHit = null;
  else if (impact.age >= 0 && impact.at !== lastHit) {
    lastHit = impact.at;
    if (wanted) sea?.crash(Math.max(-.85, Math.min(.85, impact.x / W * 2 - 1)), impact.power);
  }
};

const animate = time => {
  if (last === null || time - last >= 27) {
    if (last !== null) {
      const step = Math.min(.09, (time - last) / 1000);
      elapsed = (elapsed + step) % LOOP;
      waterTime += step;
    }
    last = time;
    draw();
  }
  frame = requestAnimationFrame(animate);
};

const restart = () => {
  window.cancelAnimationFrame(frame);
  elapsed = 0;
  waterTime = 0;
  last = null;
  lastHit = null;
  draw();
  if (!still.matches) frame = requestAnimationFrame(animate);
};

const resize = () => {
  measure();
  if (!W || !H) return;
  screen.lineCap = 'round';
  screen.lineJoin = 'round';
  paintNight();
  draw();
};

new ResizeObserver(resize).observe(canvas);
still.addEventListener('change', restart);
resize();
restart();
