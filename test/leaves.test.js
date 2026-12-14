import assert from 'node:assert/strict';
import { test } from 'node:test';
import { makeLeaves } from '../src/hunt/leaves.js';

const shelf = (ids, saved = null) => { const box = { saved }; return [makeLeaves(ids, () => box.saved, v => { box.saved = v; }), box]; };

test('finding counts once, and is saved', () => {
  const [leaves, box] = shelf(['a', 'b']);
  assert.equal(leaves.find('a'), true); assert.equal(leaves.find('a'), false);
  assert.equal(leaves.count, 1); assert.equal(leaves.complete, false); assert.equal(box.saved, '["a"]');
  leaves.find('b'); assert.equal(leaves.complete, true);
});
test('a later visit remembers, ignoring facts that no longer exist', () => {
  const [leaves] = shelf(['a', 'b'], '["a","gone"]');
  assert.equal(leaves.count, 1); assert.equal(leaves.has('a'), true); assert.equal(leaves.find('gone'), false);
});
test('a book that was full has blank leaves again when history is added', () => assert.equal(shelf(['a', 'b', 'new'], '["a","b"]')[0].complete, false));
test('unreadable saves begin an empty book', () => { for (const bad of ['{', '5', 'null', '{"a":1}']) assert.equal(shelf(['a'], bad)[0].count, 0); });
test('starting again empties it', () => { const [leaves, box] = shelf(['a'], '["a"]'); leaves.clear(); assert.equal(leaves.count, 0); assert.equal(box.saved, '[]'); });
