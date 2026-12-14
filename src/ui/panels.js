// The sheets that open over the scene. Only one is open at a time; Escape, its cross or its tool closes it.
import { $ } from './dom.js';

const all = [];
export const anyOpen = () => all.some(p => p.isOpen);
export const closePanels = back => all.forEach(p => p.hide(back));
export const makePanel = (toolId, sheetId, { opened, closed } = {}) => {
  const tool = $(toolId), sheet = $(sheetId); let scroll = 0;
  const panel = {
    tool, sheet, get isOpen() { return !sheet.hidden; },
    show() { all.forEach(p => p !== panel && p.hide(false)); sheet.hidden = false; tool.setAttribute('aria-expanded', true); opened?.(); sheet.scrollTop = scroll; sheet.querySelector('.shut')?.focus({ preventScroll: true }); },
    hide(back = true) { if (sheet.hidden) return; scroll = sheet.scrollTop; sheet.hidden = true; tool.setAttribute('aria-expanded', false); if (back) tool.focus({ preventScroll: true }); closed?.(); },
  };
  tool.addEventListener('click', () => panel.isOpen ? panel.hide() : panel.show()); sheet.querySelector('.shut')?.addEventListener('click', () => panel.hide());
  all.push(panel); return panel;
};
addEventListener('keydown', e => { if (e.key === 'Escape') closePanels(true); });
