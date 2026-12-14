// Which leaves of the book have been found. Knows nothing of the page, so it can be tested on its own.
export const makeLeaves = (ids, read, write) => {
  const known = new Set(ids); let saved = [];
  try { const was = JSON.parse(read() || '[]'); if (Array.isArray(was)) saved = was; } catch { /* unreadable: begin again */ }
  const found = new Set(saved.filter(id => known.has(id)));
  return {
    total: known.size, get count() { return found.size; }, get complete() { return found.size === known.size; },
    has: id => found.has(id),
    find: id => { if (!known.has(id) || found.has(id)) return false; found.add(id); write(JSON.stringify([...found])); return true; }, // true the first time only
    clear: () => { found.clear(); write('[]'); },
  };
};
