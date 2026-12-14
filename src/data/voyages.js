// the story: when each line is told (in seconds), and what the scene does meanwhile
const TALE = [
  [0, 'ஆயிரம் ஆண்டுகளுக்கு முன்பு', 'a thousand years ago'],
  [5, 'முத்துக்குளிப்போர் மூழ்குகின்றனர்', 'divers go down for pearls'],
  [10, 'பெருவுடையார் கோயில் மணி ஒலிக்கிறது', 'the Big Temple bell rings'],
  [15, 'சோழர் கப்பல் வருகிறது', 'a Chola boat is coming'],
  [26.5, 'துணி, மிளகு, முத்து ஏற்றப்படுகின்றன', 'cloth, pepper and pearls go aboard'],
  [32.5, '“வென்று வருக!” என்கிறார் மன்னர்', '“return victorious!” says the king'],
  [38.5, 'கப்பல் கடல் கடந்து செல்கிறது', 'and it sails across the sea'],
];

// Everyone who sails in. Visitors turn back the way they came: the Arabs round the south (left), the others from the east (right).
// land: what comes ashore. load: what goes aboard, besides the divers' pearls. lines: what the crew says coming in, at anchor, leaving. harbour: the entry in the harbour list.
export const visit = (key, kind, mood, from, ta, en, land, load, pearls, lines, harbour) => ({ harbour, key, kind, mood, from, land, load, pearls, lines, dive: 1, comes: 0, stops: 10, leaves: 17, gone: 28, tale: [[0, ta[0], en[0]], [9.5, ta[1], en[1]], [17, ta[2], en[2]]] });

const COMING = ['சோழ நாட்டுக்கு வருகிறோம்', 'We are coming to the Chola country'], HOME = ['ஊர் திரும்புகிறோம்', 'We are sailing home'];

export const VOYAGES = [
  { key: 'navay', kind: 'navay', mood: 'chola', bells: [10.4], harbour: { ta: 'சோழர் நாவாய்', en: 'Chola great ship', goods: 'cloth, pepper and pearls', tune: 'singers, vina and udukkai' }, tale: TALE, pearls: true, land: [], load: ['cloth', 'pepper'], dive: 6, comes: 15, stops: 26.5, leaves: 38.5, gone: 51,
    lines: [['சரக்கு ஏற்ற வருகிறோம்', 'We are coming for cargo'], ['துணி, மிளகு, முத்து ஏற்றுகிறோம்', 'We are loading cloth, pepper and pearls'], ['கடல் கடந்து வாணிகம் செய்யச் செல்கிறோம்', 'We are off to trade across the sea']] },
  visit('lanka', 'navay', 'chola', 0, ['ஈழம் செல்லும் கப்பல் வருகிறது', 'நடராசர் செப்புத் திருமேனி ஏற்றப்படுகிறது', 'கப்பல் ஈழத்துக்குச் செல்கிறது'], ['a ship bound for Lanka is coming', 'a bronze Nataraja goes aboard', 'and it sails for Lanka'], [], ['nataraja'], false,
    [['ஈழம் செல்லச் சரக்கு ஏற்ற வருகிறோம்', 'We are loading here for Lanka'], ['நடராசர் திருமேனியை ஏற்றுகிறோம்', 'We are taking a Nataraja aboard'], ['ஈழத்துக்குச் செல்கிறோம்', 'We are sailing to Lanka']],
    { ta: 'ஈழக் கப்பல்', en: 'Ship to Lanka', goods: 'a bronze Nataraja', tune: 'singers, vina and udukkai' }),
  visit('thoni', 'thoni', 'chola', -1, ['சோழர் தோணி வருகிறது', 'நெல்லும் உப்பும் கொண்டு வருகிறது', 'கரையோரமாகச் செல்கிறது'], ['a Chola thoni is coming', 'it brings rice and salt', 'and goes on along the coast'], ['rice', 'rice'], [], false,
    [['துறைமுகத்துக்கு வருகிறோம்', 'We are coming into port'], ['நெல்லும் உப்பும் கொண்டு வந்தோம்', 'We have brought rice and salt'], ['அடுத்த ஊருக்குச் செல்கிறோம்', 'We are off to the next town']],
    { ta: 'சோழர் தோணி', en: 'Chola thoni', goods: 'rice and salt', tune: 'singers, vina and udukkai' }),
  visit('dhow', 'dhow', 'arab', -1, ['அரபு வணிகர்கள் வருகின்றனர்', 'குதிரைகளைக் கொண்டு வருகின்றனர்', 'முத்தும் துணியும் கொண்டு திரும்புகின்றனர்'], ['Arab traders are coming', 'they bring horses', 'they go home with pearls and cloth'], ['horse', 'horse'], ['cloth'], true, [COMING, ['குதிரைகளைக் கொண்டு வந்தோம்', 'We have brought horses'], HOME],
    { ta: 'அரேபியர்', en: 'Arabs', goods: 'horses', tune: 'oud and duff' }),
  visit('junk', 'junk', 'china', 1, ['சீன வணிகர்கள் வருகின்றனர்', 'பட்டும் பீங்கானும் கொண்டு வருகின்றனர்', 'முத்தும் மிளகும் கொண்டு திரும்புகின்றனர்'], ['Chinese traders are coming', 'they bring silk and porcelain', 'they go home with pearls and pepper'], ['silk', 'jar'], ['pepper'], true, [COMING, ['பட்டும் பீங்கானும் கொண்டு வந்தோம்', 'We have brought silk and porcelain'], HOME],
    { ta: 'சீனர்', en: 'Chinese', goods: 'silk and porcelain', tune: 'qin and flute' }),
  visit('outrigger', 'outrigger', 'srivijaya', 1, ['ஸ்ரீவிஜய வணிகர்கள் வருகின்றனர்', 'கற்பூரமும் சந்தனமும் கொண்டு வருகின்றனர்', 'துணியும் புத்தர் சிலையும் கொண்டு திரும்புகின்றனர்'], ['traders of Srivijaya are coming', 'they bring camphor and sandalwood', 'they go home with cloth and a bronze Buddha'], ['wood', 'camphor'], ['cloth', 'buddha'], false, [COMING, ['கற்பூரமும் சந்தனமும் கொண்டு வந்தோம்', 'We have brought camphor and sandalwood'], HOME],
    { ta: 'ஸ்ரீவிஜயர்', en: 'Srivijaya', goods: 'camphor and sandalwood', tune: 'xylophone and flute' }),
];
