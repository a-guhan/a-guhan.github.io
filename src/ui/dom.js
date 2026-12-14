export const $ = id => document.getElementById(id);
export const el = (tag, text = '', { lang, className } = {}) => {
  const e = document.createElement(tag); e.textContent = text;
  if (lang) e.lang = lang; if (className) e.className = className;
  return e;
};
export const button = (onClick, className) => { const b = el('button', '', { className }); b.type = 'button'; b.addEventListener('click', onClick); return b; };
