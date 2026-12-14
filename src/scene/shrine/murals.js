import { MURALS, muralImage } from '../../data/murals.js';
import { H, W, horizon, ink, night } from '../../engine/stage.js';

const images = new Map();
export let muralRevision = 0;

export const muralBox = i => {
  const width = Math.min(W * .24, H * .25), height = width * 1.29;
  return [W / 2 + (i - 1) * (width + W * .023), horizon - height / 2 - 31, width, height];
};

export const drawMurals = g => {
  for (const [i, mural] of MURALS.entries()) {
    if (!images.has(mural.id)) {
      const image = document.createElement('img');
      image.onload = () => { muralRevision++; };
      images.set(mural.id, image);
      image.src = muralImage(mural).href;
    }
    const image = images.get(mural.id), [x, y, w, h] = muralBox(i);
    const left = x - w / 2, top = y - h / 2;
    g.fillStyle = night ? '#67433e' : '#d1a275';
    g.fillRect(left - 5, top - 5, w + 10, h + 10);
    if (image.naturalWidth) g.drawImage(image, left, top, w, h);
    if (night) {
      g.fillStyle = '#29142b38';
      g.fillRect(left, top, w, h);
    }
    g.strokeStyle = night ? '#dcaf78' : '#96613d';
    g.lineWidth = 1.4;
    g.strokeRect(left - 2, top - 2, w + 4, h + 4);
    g.textAlign = 'center';
    g.fillStyle = ink.ink;
    g.font = Math.min(19, w * .18) + 'px Kavivanar';
    g.fillText(mural.ta, x, top + h + 20, w - 3);
    g.textAlign = 'left';
  }
  g.textAlign = 'center';
  g.fillStyle = ink.ink;
  g.font = '15px Kavivanar';
  g.fillText('Murals from the passage around the sanctum', W / 2, horizon + 17, W - 42);
  g.textAlign = 'left';
};
