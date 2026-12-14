import { drawDhow } from './dhow.js';
import { drawJunk } from './junk.js';
import { drawNavay } from './navay.js';
import { drawOutrigger } from './outrigger.js';
import { drawThoni } from './thoni.js';

// To add a ship: draw it heading right with (0, 0) at the waterline amidships, and name it here.
const SHIPS = { navay: drawNavay, thoni: drawThoni, dhow: drawDhow, junk: drawJunk, outrigger: drawOutrigger };
export const drawShip = (kind, g, k, t, rowing, lanka = false) => SHIPS[kind](g, k, t, rowing, lanka);
