// The treasure hunt: touching things in the scene and places on the map fills the book. The last leaf starts the festival.
import { FACTS } from '../data/facts/index.js';
import { PLACES } from '../data/places.js';
import { keep, recall } from '../engine/store.js';
import { makeLeaves } from './leaves.js';

export const leaves = makeLeaves([...FACTS, ...PLACES].map(f => f.id), () => recall('leaves'), value => keep('leaves', value));
export const hunt = new EventTarget(); // 'change' when the book changes, 'complete' when its last leaf is found

const changed = () => hunt.dispatchEvent(new Event('change'));
export const discover = id => {
  if (!leaves.find(id)) return false;
  changed(); if (leaves.complete) hunt.dispatchEvent(new Event('complete'));
  return true;
};
export const startAgain = () => { leaves.clear(); changed(); };
