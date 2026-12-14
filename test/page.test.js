// The Chola page preloads its modules, and the homepage links to projects by URL.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { PROJECTS } from '../src/data/projects.js';

const root = new URL('../', import.meta.url), read = path => readFileSync(new URL(path, root), 'utf8');

test('the Chola page preloads exactly the modules main.js imports', () => {
  const seen = new Set(), walk = path => { if (seen.has(path)) return; seen.add(path); for (const [, to] of read(path).matchAll(/^(?:import|export) (?:[^'\n]* from )?'([^']+)';/gm)) walk(new URL(to, new URL(path, root)).href.slice(root.href.length)); };
  const page = new URL('chola/index.html', root), html = readFileSync(page, 'utf8');
  const path = href => new URL(href, page).href.slice(root.href.length);
  const main = path(html.match(/type="module" src="([^"]+)"/)[1]);
  walk(main); seen.delete(main);
  const listed = [...html.matchAll(/rel="modulepreload" href="([^"]+)"/g)].map(m => path(m[1]));
  assert.deepEqual(listed.sort(), [...seen].sort());
});

test('the project catalog has unique links and its local pages exist', () => {
  const links = new Set();
  for (const { href, icon } of PROJECTS) {
    const url = new URL(href, root);
    assert.ok(!links.has(url.href), href);
    links.add(url.href);
    if (url.protocol === 'file:') assert.ok(existsSync(url.pathname.endsWith('/') ? new URL('index.html', url) : url), href);
    assert.ok(existsSync(new URL(icon, root)), icon);
  }
  assert.ok(links.has(new URL('chola/', root).href));
});
