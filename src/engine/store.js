// Small things remembered between visits. Private windows may refuse; the page then simply forgets.
export const recall = key => { try { return localStorage.getItem(key); } catch { return null; } };
export const keep = (key, value) => { try { localStorage.setItem(key, value); } catch { /* forgotten */ } };
