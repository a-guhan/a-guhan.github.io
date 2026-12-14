// The reward: night falls, Thanjavur is lit, every ship comes in and the king gives thanks.
import { evening, night, still } from '../engine/stage.js';
import { recall } from '../engine/store.js';
import { call, trip } from '../story.js';

export const FESTIVAL = { key: 'festival', kind: null, mood: 'shrine', fleet: true, pearls: false, land: [], load: [], lines: [], bells: [1.2, 9, 18], dive: 1, comes: 0, stops: 9, leaves: 26, gone: 27, pose: 22,
  tale: [[0, 'தஞ்சை விழாக்கோலம் பூண்டது', 'Thanjavur is lit for a festival'], [8.5, 'எல்லாக் கப்பல்களும் கூடிவிட்டன', 'every ship has come in'], [17, '“வரலாற்றைத் தேடிய உமக்கு நன்றி!”', '“thank you for finding our history,” says the king']] };

export const usualNight = () => recall('sky') ? recall('sky') === 'night' : evening.matches; // follows the device until someone chooses
let forced = false;

export const celebrate = () => { call(FESTIVAL); };
// After each step of the story: should the sky change for the festival, or change back? Returns the night wanted, or null to leave it.
export const festivalSky = () => {
  if (trip === FESTIVAL && !forced) { forced = true; return night ? null : true; }
  if (trip !== FESTIVAL && forced) { forced = false; return usualNight() === night ? null : usualNight(); }
  return null;
};
export const endsByItself = then => { if (still.matches) setTimeout(() => trip === FESTIVAL && then(), 20000); }; // nothing moves to end it, so a timer does
