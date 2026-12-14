// label: how the name sits beside its dot, [dx, dy, text-anchor]. way: the sea route that leads there (see WAYS).
export const PLACES = [
  { id: 'place-thanjavur', name: ['தஞ்சாவூர்', 'Thanjavur'], at: [79.14, 10.79], kind: 'home', label: [-14, -8, 'end'], way: '', mood: 'chola', source: 'sahapedia',
    ta: 'சோழர் தலைநகரம்; பெரிய கோயில் இங்கே உள்ளது.',
    en: 'The Chola capital, home of the Big Temple.' },
  { id: 'place-nagapattinam', name: ['நாகப்பட்டினம்', 'Nagapattinam'], at: [79.84, 10.77], kind: 'home', label: [13, -10, 'start'], way: '', mood: 'chola', source: 'leiden',
    ta: 'சோழர் துறைமுகம்; ஸ்ரீவிஜய மன்னர் எழுப்பிய புத்த விகாரம் இங்கே இருந்தது.',
    en: 'The great port. A king of Srivijaya had a Buddhist monastery built here.' },
  { id: 'place-polonnaruwa', name: ['பொலன்னறுவை', 'Polonnaruwa'], at: [81, 7.94], kind: 'power', label: [4, 27, 'middle'], way: 'lanka', mood: 'chola', source: 'lanka',
    ta: 'ஈழத்தில் சோழர் தலைநகரம்; சிவன் கோயிலும் செப்புத் திருமேனிகளும் கிடைத்தன.',
    en: 'The Chola capital in Lanka until 1070. Siva temples and bronzes were found here.' },
  { id: 'place-maldives', name: ['மாலத்தீவு', 'Maldives'], at: [73.3, 4.3], kind: 'power', label: [-12, 8, 'end'], way: 'isles', mood: 'chola', source: 'rajendra',
    ta: 'சோழர் கல்வெட்டுகள் இத்தீவுகளை வென்றதாகக் கூறுகின்றன.',
    en: 'Chola inscriptions claim these islands.' },
  { id: 'place-nicobar', name: ['நக்கவாரம்', 'Nicobar'], at: [93.8, 7.1], kind: 'power', label: [0, -14, 'middle'], way: 'east', mood: 'chola', source: 'rajendra',
    ta: 'கி.பி. 1025 படையெடுப்பின் கல்வெட்டில் நக்கவாரம் எனக் குறிக்கப்படுகிறது.',
    en: 'Named Nakkavaram in the inscription of the 1025 expedition.' },
  { id: 'place-kedah', name: ['கடாரம்', 'Kadaram (Kedah)'], at: [100.4, 5.7], kind: 'power', label: [13, -3, 'start'], way: 'east', mood: 'srivijaya', source: 'kulke',
    ta: 'இராசேந்திரன் கி.பி. 1025-இல் வென்ற இடம்.',
    en: 'Taken by the navy of Rajendra in 1025.' },
  { id: 'place-srivijaya', name: ['ஸ்ரீவிஜயம்', 'Srivijaya (Palembang)'], at: [104.75, -2.98], kind: 'trade', label: [13, 6, 'start'], way: 'palembang', mood: 'srivijaya', source: 'kulke',
    ta: 'முதலில் நட்பு நாடு; 1025-இல் சோழர் தாக்கினர். கற்பூரமும் சந்தனமும் இக்கடல் வழியே வந்தன.',
    en: 'First a friend, then raided in 1025. Camphor and sandalwood came by these seas.' },
  { id: 'place-barus', name: ['பாருஸ்', 'Barus'], at: [98.4, 2], kind: 'trace', label: [-12, 10, 'end'], way: 'barus', mood: 'srivijaya', source: 'lobu-tua',
    ta: 'ஐந்நூற்றுவர் வணிகக் குழுவின் தமிழ்க் கல்வெட்டு, கி.பி. 1088.',
    en: 'A camphor port. A Tamil inscription of the Five Hundred guild, 1088.' },
  { id: 'place-takua-pa', name: ['தக்குவாபா', 'Takua Pa'], at: [98.35, 8.87], kind: 'trace', label: [6, -14, 'middle'], way: 'takua', mood: 'srivijaya', source: 'takua-pa',
    ta: 'மணிக்கிராமம் வணிகக் குழுவைக் குறிக்கும் தமிழ்க் கல்வெட்டு.',
    en: 'A Tamil inscription about a water tank names the Manigramam guild.' },
  { id: 'place-quanzhou', name: ['சுவான்சௌ', 'Quanzhou'], at: [118.6, 24.9], kind: 'trace', label: [-14, 2, 'end'], way: 'china', mood: 'china', source: 'quanzhou',
    ta: 'தமிழ் வணிகர்களின் சிவன் கோயில்; தமிழும் சீனமும் உள்ள கல்வெட்டு, கி.பி. 1281.',
    en: 'Tamil merchants had a Siva temple here, with a Tamil and Chinese inscription of 1281.' },
  { id: 'place-kaifeng', name: ['சீன அரசவை', 'Song court (Kaifeng)'], at: [114.3, 34.8], kind: 'trade', label: [-14, 6, 'end'], way: 'china', mood: 'china', source: 'tamils-china',
    ta: 'கி.பி. 1015-இல் சோழத் தூதர்கள் முத்துகளோடு வந்தனர்.',
    en: 'Chola envoys arrived in 1015 with gifts of pearls.' },
  { id: 'place-siraf', name: ['சிராஃப்', 'Siraf'], at: [52.3, 27.7], kind: 'trade', label: [-2, -14, 'middle'], way: 'arab', mood: 'arab', source: 'smithsonian',
    ta: 'கயிற்றால் தைக்கப்பட்ட கப்பல்கள் இங்கே கட்டப்பட்டன.',
    en: 'A great port of the Gulf, known for ships sewn with rope.' },
  { id: 'place-hormuz', name: ['ஓர்முசு', 'Hormuz'], at: [56.5, 27.1], kind: 'trade', label: [14, 4, 'start'], way: 'arab', mood: 'arab', source: 'kayal',
    ta: 'குதிரைகள் ஏற்றிய கப்பல்கள் இங்கிருந்து வந்ததாக மார்க்கோ போலோ எழுதினார்.',
    en: 'Marco Polo wrote of horse ships sailing from here to the Tamil coast.' },
  { id: 'place-aden', name: ['ஏடன்', 'Aden'], at: [45, 12.8], kind: 'trade', label: [10, 24, 'start'], way: 'aden', mood: 'arab', source: 'kayal',
    ta: 'செங்கடல் வாயிலில் உள்ள துறைமுகம்; இங்கிருந்தும் குதிரைகள் வந்தன.',
    en: 'The port at the mouth of the Red Sea. Horses came from here too.' },
];

export const KEY = { home: 'Chola heartland', power: 'ruled or raided', trace: 'Tamil merchants left traces', trade: 'trading partners' };

// routes as [longitude, latitude]; sketched, not exact
export const WAYS = {
  arab: ['trade', [52.3, 27.4], [55.5, 26.2], [57.5, 25], [62, 21], [69, 14], [74.5, 8.5], [77.5, 6.6], [81, 5.2], [82.8, 7.5], [81, 10.2], [79.9, 10.75]], aden: ['trade', [45, 12.5], [52, 13.2], [62, 11.5], [72, 8.6], [77.5, 6.4]],
  lanka: ['power', [79.9, 10.7], [80.9, 10], [81.5, 8.8], [81.1, 8]], isles: ['power', [77.3, 6.6], [75.4, 5.2], [73.5, 4.4]],
  east: ['power', [79.9, 10.75], [86, 9.2], [93.6, 6.6], [97, 6.2], [100.2, 5.6]], barus: ['trace', [93.6, 6.4], [95, 4], [98.2, 2]], takua: ['trace', [93.8, 7.2], [96.4, 8.6], [98.2, 8.8]],
  palembang: ['trade', [100.2, 5.4], [101.4, 2.8], [103.8, 1.1], [105, -.8], [105.2, -2.4]], china: ['trade', [103.8, 1.1], [106, 4.2], [110, 10], [112.5, 16], [115, 21], [118.5, 24.6]],
};

// a place further out lights up every leg of the way there
export const LEGS = { china: ['east', 'palembang', 'china'], palembang: ['east', 'palembang'], barus: ['east', 'barus'], takua: ['east', 'takua'], aden: ['aden', 'arab'], isles: ['isles', 'arab'] };
