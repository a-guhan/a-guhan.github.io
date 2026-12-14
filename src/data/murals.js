// Museum reproductions photographed by Rainer Halama (Wikimedia Commons).
export const MURALS = [
  { id: 'sundarar', en: 'Sundarar', ta: 'சுந்தரர்', file: 'The_story_of_Sundarar-WUS-03438', related: 'temple-singers' },
  { id: 'tripurantaka', en: 'Tripurantaka', ta: 'திரிபுராந்தகர்', file: 'Tripurantaka-WUS-02680', related: 'temple-name' },
  { id: 'dakshinamurti', en: 'Dakshinamurti', ta: 'தட்சிணாமூர்த்தி', file: 'Dakshinamurthy-WUS-03440', related: 'adavallan' },
];

export const muralCredit = mural => 'https://commons.wikimedia.org/wiki/File:Brihadisvara_Temple-Museum-Chola_frescos-' + mural.file + '.jpg';

export const muralImage = mural => new URL('../../assets/mural-' + mural.id + '.webp', import.meta.url);
