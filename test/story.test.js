import assert from 'node:assert/strict';
import { test } from 'node:test';
import { VOYAGES } from '../src/data/voyages.js';

test('calling a crew counts as its visit in the current round', async t => {
  const motion = { matches: false };
  let random = 0;
  t.mock.method(Math, 'random', () => random);
  globalThis.matchMedia = () => motion;
  globalThis.document = { querySelector: () => ({ getContext: () => ({}) }) };
  t.after(() => { delete globalThis.matchMedia; delete globalThis.document; });
  const story = await import('../src/story.js');
  const next = () => { story.tick(story.trip.gone - story.now() + 6); story.steer(); return story.trip; };
  const called = VOYAGES[1];

  story.call(called, true);
  story.tick(.8);
  story.steer();
  assert.equal(story.trip, called);
  assert.ok(Math.abs(story.now() - (called.stops - 3)) < .001);
  assert.deepEqual(Array.from({ length: VOYAGES.length - 2 }, next), VOYAGES.slice(2));

  random = .99;
  const secondRound = Array.from({ length: VOYAGES.length }, next);
  assert.deepEqual(new Set(secondRound), new Set(VOYAGES));
  assert.equal(secondRound.at(-1), VOYAGES[0]);
  random = 0;
  assert.notEqual(next(), secondRound.at(-1));

  motion.matches = true;
  story.steer();
  assert.ok(story.now() > story.trip.stops && story.now() < story.trip.leaves);
  assert.equal(story.ship.rowing, 0);
});
