// Every fact on the site. A new subject gets its own file beside this one, and a line here.
import { MURALS } from '../murals.js';
import bigTemple from './big-temple.js';
import seaTrade from './sea-trade.js';

export const FACTS = [...bigTemple, ...seaTrade];

// Whoever a fact is about, in the order of the book. `ask` is the hint on a blank leaf.
export const SUBJECTS = [
  { key: 'Temple', ta: 'பெரிய கோயில்', en: 'The Big Temple', ask: ['கோயிலுக்குள் சென்று சுவரைத் தொடுங்கள்', 'Touch the temple to step inside, then touch its walls'] },
  { key: 'Shiva', ta: 'பெருவுடையார்', en: 'Shiva', ask: ['கோயிலுக்குள் இலிங்கத்தைத் தொடுங்கள்', 'In the temple, touch the linga'] },
  { key: 'Nataraja', ta: 'ஆடவல்லான்', en: 'Nataraja', ask: ['கோயிலுக்குள் நடராசரைத் தொடுங்கள்', 'In the temple, touch the dancing Shiva'] },
  { key: 'Nandi', ta: 'நந்தி', en: 'Nandi', ask: ['கோயிலுக்குள் பின்னால் திரும்பி நந்தியைத் தொடுங்கள்', 'In the temple, turn right round and touch the bull'] },
  { key: 'Priest', ta: 'வழிபாடு', en: 'Worship', ask: ['கோயிலுக்குள் பூசை செய்பவரைத் தொடுங்கள்', 'In the temple, touch the priest'] },
  { key: 'Lamp', ta: 'விளக்குகள்', en: 'The lamps', ask: ['கோயிலுக்குள் விளக்கைத் தொடுங்கள்', 'In the temple, touch a standing lamp'] },
  { key: 'Singers', ta: 'பாடகர்கள்', en: 'The singers', ask: ['கோயிலுக்குள் பாடுவோரைத் தொடுங்கள்', 'In the temple, touch the singers'] },
  { key: 'Dancer', ta: 'ஆடல்மகளிர்', en: 'The dancers', ask: ['கோயிலுக்குள் ஆடுபவரைத் தொடுங்கள்', 'In the temple, touch the dancer'] },
  ...MURALS.map(({ en, ta }) => ({ key: en, ta, en, ask: ['ஓவியச் சுவரை நோக்கித் திரும்புங்கள்', 'Turn towards the painted wall'] })),
  { key: 'Carved dancers', ta: 'ஆடற்கரணங்கள்', en: 'The carved dancers', ask: ['கோயிலுக்குள் இடப்புறம் திரும்பிச் சிற்பங்களைத் தொடுங்கள்', 'In the temple, turn left and touch the carvings'] },
  { key: 'Inscription', ta: 'கல்வெட்டு', en: 'The inscription', ask: ['கோயிலுக்குள் இடப்புறம் திரும்பிக் கல்வெட்டைத் தொடுங்கள்', 'In the temple, turn left and touch the writing'] },
  { key: 'Devotees', ta: 'அடியார்கள்', en: 'The worshippers', ask: ['கோயிலுக்குள் வணங்குவோரைத் தொடுங்கள்', 'In the temple, touch the people praying'] },
  { key: 'King', ta: 'அரசர்', en: 'The king', ask: ['அரசரைத் தொடுங்கள்', 'Touch the king'] },
  { key: 'Port', ta: 'நாகப்பட்டினம்', en: 'Nagapattinam port', ask: ['துறைமுகத்தைத் தொடுங்கள்', 'Touch the port on the left'] },
  { key: 'navay', ta: 'சோழர் நாவாய்', en: 'Chola great ship', ask: ['சோழர் கப்பலைத் தொடுங்கள்', 'Touch the great ship with the tiger sail'] },
  { key: 'lanka', ta: 'ஈழக் கப்பல்', en: 'Ship to Lanka', ask: ['ஈழக் கப்பலைத் தொடுங்கள்', 'Touch the ship bound for Lanka'] },
  { key: 'thoni', ta: 'சோழர் தோணி', en: 'Chola thoni', ask: ['தோணியைத் தொடுங்கள்', 'Touch the small boat with rice'] },
  { key: 'Kattumaram', ta: 'கட்டுமரம்', en: 'Kattumaram', ask: ['கட்டுமரத்தைத் தொடுங்கள்', 'Touch the log raft'] },
  { key: 'dhow', ta: 'அரேபியர்', en: 'The Arabs', ask: ['அரபுக் கப்பலைத் தொடுங்கள்', 'Touch the ship with horses'] },
  { key: 'junk', ta: 'சீனர்', en: 'The Chinese', ask: ['சீனக் கப்பலைத் தொடுங்கள்', 'Touch the ship with silk'] },
  { key: 'outrigger', ta: 'ஸ்ரீவிஜயர்', en: 'Srivijaya', ask: ['ஸ்ரீவிஜயக் கப்பலைத் தொடுங்கள்', 'Touch the ship with camphor'] },
  { key: 'Pearl diver', ta: 'முத்துக்குளிப்போர்', en: 'Pearl divers', ask: ['முத்துக்குளிப்போரைத் தொடுங்கள்', 'Touch a pearl diver'] },
  { key: 'Fish', ta: 'மீன்கள்', en: 'The fish', ask: ['துள்ளும் மீனைத் தொடுங்கள்', 'Touch a fish as it leaps'] },
  { key: 'Sea', ta: 'கடல்', en: 'The sea', ask: ['கடலைத் தொடுங்கள்', 'Touch the open sea'] },
  { key: 'Sky', ta: 'வானம்', en: 'The sky', ask: ['வானத்தைத் தொடுங்கள்', 'Touch the sky'] },
];
