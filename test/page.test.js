// index.html lists the modules it needs so that browsers fetch them together; this keeps the list true.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url), read = path => readFileSync(new URL(path, root), 'utf8');

test('index.html preloads exactly the modules main.js imports', () => {
  const seen = new Set(), walk = path => { if (seen.has(path)) return; seen.add(path); for (const [, to] of read(path).matchAll(/^(?:import|export) (?:[^'\n]* from )?'([^']+)';/gm)) walk(new URL(to, new URL(path, root)).href.slice(root.href.length)); };
  walk('src/main.js'); seen.delete('src/main.js');
  const listed = [...read('index.html').matchAll(/rel="modulepreload" href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(listed.sort(), [...seen].sort());
});
