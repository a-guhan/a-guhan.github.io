// The history must stay whole as it grows: every fact findable, sourced and in both languages.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { FACTS, SUBJECTS } from '../src/data/facts/index.js';
import { MURALS, muralImage } from '../src/data/murals.js';
import { MUSIC } from '../src/data/music.js';
import { LEGS, PLACES, WAYS } from '../src/data/places.js';
import { SOURCES } from '../src/data/sources.js';
import { VOYAGES } from '../src/data/voyages.js';

const all = [...FACTS, ...PLACES];

test('ids are unique', () => assert.equal(new Set(all.map(f => f.id)).size, all.length));
test('everything has Tamil, English and a known source', () => {
  for (const f of all) { assert.match(f.ta, /[஀-௿]/, f.id); assert.match(f.en, /[a-z]/i, f.id); assert.ok(SOURCES[f.source], `${f.id}: no source called ${f.source}`); }
});
test('every fact is about a listed subject, and every subject has facts', () => {
  for (const f of FACTS) assert.ok(SUBJECTS.some(s => s.key === f.about), f.id);
  for (const s of SUBJECTS) assert.ok(FACTS.some(f => f.about === s.key), s.key);
});
test('no source is left unused', () => { for (const key in SOURCES) assert.ok(all.some(f => f.source === key), key); });
test('voyages have music and are told in order', () => {
  for (const v of VOYAGES) { assert.ok(MUSIC[v.mood], v.key); assert.deepEqual(v.tale.map(l => l[0]), v.tale.map(l => l[0]).sort((a, b) => a - b), v.key); assert.ok(v.comes < v.stops && v.stops < v.leaves && v.leaves < v.gone, v.key); }
});
test('places have music and known routes', () => {
  for (const p of PLACES) { assert.ok(MUSIC[p.mood], p.id); if (p.way) for (const leg of LEGS[p.way] || [p.way]) assert.ok(WAYS[leg], `${p.id}: ${leg}`); }
});

test('each mural has a local reproduction, a discoverable fact and a related fact', () => {
  for (const mural of MURALS) {
    assert.ok(existsSync(muralImage(mural)), mural.id);
    assert.ok(FACTS.some(f => f.about === mural.en), mural.id);
    assert.ok(FACTS.some(f => f.id === mural.related && f.about !== mural.en), mural.id);
  }
});
