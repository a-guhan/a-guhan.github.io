// The map's panel. The map itself, with its coastlines, is fetched when it is first opened.
import { band, heard } from '../sound/index.js';
import { trip } from '../story.js';
import { el } from './dom.js';
import { makePanel } from './panels.js';

let chart = null;
const load = () => chart ??= import('./chart.js').catch(error => { chart = null; throw error; });
const panel = makePanel('map', 'chart', {
  opened: () => load().then(c => c.visit(), () => panel.sheet.querySelector('#tells').replaceChildren(el('p', 'The map could not be loaded. Check your connection and open it again.'))),
  closed: () => { if (heard()) band.mood(trip.mood); },
});
export const mapOpen = () => panel.isOpen;
export const showPlace = (id, found) => { panel.show(); load().then(c => { c.visit(id, found); panel.sheet.scrollTop = 0; }, () => {}); };
