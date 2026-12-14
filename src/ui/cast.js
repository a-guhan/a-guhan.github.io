// Everyone who can be touched, back to front: what they say they are doing, and the box round them as [x, y, width, height] (the last two before scaling).
import { H, W, horizon, line, size, still } from '../engine/stage.js';
import { divers, given, phase } from '../scene/divers.js';
import { leap, shoal, whereFish } from '../scene/fish.js';
import { KING } from '../scene/king.js';
import { raftAt } from '../scene/raft.js';
import { spots, folk } from '../scene/shrine.js';
import { clock, go, now, place, ship, trip } from '../story.js';

const area = (x0, y0, x1, y1) => [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / size, (y1 - y0) / size];
// who sits for the close look: people, instrument, and the colours they wear
const PAIR = { chola: ['chola', 'vina', 'teal', 'pink'], arab: ['arab', 'oud', 'mint', 'teal'], china: ['china', 'qin', 'red', 'violet'], srivijaya: ['srivijaya', 'flute', 'violet', 'teal'], raft: ['chola', null, 'red', 'teal'] };
const stillFish = f => [W * [.16, .4, .86][f.i], H * [.8, .9, .84][f.i], 110, 80];

const shore = [
  { name: 'Sky', box: () => area(0, 0, W, horizon) },
  { name: 'Sea', box: () => area(0, horizon, W, H) },
  { name: 'Hi', says: () => ['வணக்கம்!', 'Hello!'], box: () => { const q = Math.min(H * .3, W * .24) / 100; return area(W * .11 - 12 * q, H * .11 - 12 * q, W * .11 + 92 * q, H * .11 + 112 * q); } },
  { name: 'Temple', says: () => ['நான் தஞ்சைப் பெருவுடையார் கோயில்', 'I am the Big Temple of Thanjavur'], enter: () => go('shrine'), box: () => [W * .875, horizon - 92 * size, 100, 190] },
  { name: 'Port', says: () => ['நான் நாகப்பட்டினம் துறைமுகம்', 'I am the port of Nagapattinam'], box: () => [W * .12, horizon - 34 * size, 150, 84] },
  { name: 'Kattumaram', says: () => ['மீன் பிடிக்கிறோம்', 'We are fishing'], pair: () => PAIR.raft, box: () => { const [x, y] = raftAt(); return [x + 6 * size, y - 10 * size, 100, 50]; } },
  { name: 'King', box: () => [W * KING + 8 * size, horizon - 92 * size, 92, 176],
    says: () => trip.fleet ? ['விழாவைக் காண்கிறேன்', 'I am watching the festival'] : trip.kind !== 'navay' ? (ship ? ['கடல் கடந்து வருவோரை வரவேற்கிறேன்', 'I welcome those who come by sea'] : ['கடலைப் பார்த்துக்கொண்டிருக்கிறேன்', 'I am watching the sea']) : !ship ? ['என் கப்பலுக்காகக் காத்திருக்கிறேன்', 'I am waiting for my ship'] : now() < trip.stops ? ['என் கப்பல் வருவதைக் காண்கிறேன்', 'I am watching my ship come in'] : ['என் கப்பலை வழியனுப்புகிறேன்', 'I am seeing my ship off'] },
  { name: 'Ship', says: () => trip.lines[now() < trip.stops ? 0 : now() < trip.leaves ? 1 : 2], pair: () => PAIR[trip.mood], box: () => ship && [ship.x, line - 118 * size, 350, 260] },
  ...shoal.map(f => ({ name: 'Fish', says: () => ship ? ['கப்பலைக் காணத் துள்ளிக் குதிக்கிறேன்', 'I am leaping up to see the boat'] : ['கப்பல் வருகிறதா என்று பார்க்கிறேன்', 'I am looking out for the boat'], focus: () => { if (clock < f.start) leap(f, clock); },
    box: () => { if (still.matches) return stillFish(f); const p = whereFish(f); return p.t > 0 && p.t < 1 && [p.x, p.y, 125, 110]; } })),
  ...divers.map(d => ({ name: 'Pearl diver', says: () => {
    const p = phase(d);
    return given(d) > 0 ? ['நான் எடுத்த முத்து கப்பலில் செல்கிறது', 'The pearl I found is sailing with the ship']
      : p < 3 ? ['மூச்சை நன்றாக இழுத்துக்கொண்டு மூழ்கப் போகிறேன்', 'One deep breath, and down I go']
      : p < 7.5 ? ['கடலடியில் சிப்பிகளை வலைப்பையில் சேர்க்கிறேன்', 'I am filling my net bag with oysters on the sea floor']
      : ['சிப்பிக்குள் முத்து இருந்தது!', 'There was a pearl inside my oyster!'];
  }, box: () => [W * d.x, H * d.y - 32 * size, 100, 92] })),
];
const round = ([x, y], s, w, h, up = 0) => [x, y - (h / 2 + up) * s, w * s / size, h * s / size]; // a box standing on a spot
const shrine = [
  { name: 'Temple hall', subject: 'Temple', says: () => ['உள்ளே வருக', 'Come in: these are my stones'], box: () => area(0, 0, W, H) },
  { name: 'Shiva', says: () => ['பெருவுடையார்: இலிங்க வடிவில் சிவன்', 'Peruvudaiyar, the great lord: Shiva as the linga'], box: () => round(spots().linga, spots().a, 120, 190) },
  { name: 'Nataraja', says: () => ['நான் ஆடவல்லான்', 'I am Adavallan, the one who dances'], box: () => round(spots().nataraja, folk(), 120, 150) },
  { name: 'Priest', says: () => ['தீபம் காட்டுகிறேன்', 'I am offering the light'], box: () => round(spots().priest, spots().a, 44, 110) },
  ...[0, 1].map(i => ({ name: 'Lamp', says: () => ['அணையா விளக்கு', 'I am kept burning'], box: () => round(spots().lamps[i], spots().a, 40, 80) })),
  { name: 'Nandi', says: () => ['என் இறைவனை நோக்கி அமர்ந்திருக்கிறேன்', 'I sit facing my lord'], box: () => round(spots().nandi, folk(), 170, 115) },
  { name: 'Singers', says: () => ['ஓம் நமசிவாய பாடுகிறோம்', 'We are singing Om Namasivaya'], box: () => round(spots().singers, folk(), 170, 110, -18) },
  { name: 'Dancer', says: () => ['இறைவன் முன் ஆடுகிறேன்', 'I am dancing before the god'], box: () => round(spots().dancer, folk(), 80, 105) },
  { name: 'Devotees', says: () => ['கைகூப்பி வணங்குகிறோம்', 'We are praying with joined hands'], box: () => { const s = folk(); return round(spots().devotees, s, Math.min(W / s, 800), 66); } },
];
const within = (where, people) => people.map(who => ({ ...who, place: where, box: () => place === where ? who.box() : null }));
export const cast = [...within('shore', shore), ...within('shrine', shrine)];
export const subjectOf = who => who.subject || (who.name === 'Ship' ? trip.key : who.name); // the ship's facts belong to whoever is aboard
