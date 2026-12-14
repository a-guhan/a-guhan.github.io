// sound, made here rather than played from files: sea, a far temple bell and conch, the ship's oars
export const VOLUME = .45; // 0 to 1

const CHOLA = { root: 130.8, beat: .92, cents: [-498, -294, 0, 204, 386, 702, 906, 1200, 1404], string: [.9978, .72], level: .3, drone: 1, glide: true };

// Short phrases for each people, as [step of the scale, beats]. Modern sketches in their spirit, not music of the time.
export const MUSIC = {
  // `rest`: the least and the most seconds of only the sea, between one line and the next.
  // The scale is Mullai pann, today's raga Mohanam, from the fifth below to the ninth above, in pure intervals.
  chola: { ...CHOLA, rest: [120, 180],
    lines: [[[2, 1], [3, .5], [4, .5], [5, 2], [4, 1], [3, 1], [2, 2]], [[4, .5], [5, .5], [6, 2], [5, 1], [4, 1], [3, 3]], [[5, 1], [6, 1], [7, 2], [6, 1], [5, 1], [4, 2]], [[4, .5], [3, .5], [2, 1], [1, 1], [0, 1], [1, 1], [2, 3]]] },
  // Inside the Big Temple, which paid 48 singers of Tamil hymns with one small and one big drum. `sea`: how much of it is still heard.
  shrine: { ...CHOLA, rest: [150, 210], sea: .15, drum: [[0, 2], [2, 3], [3.5, 3], [4, 4], [6, 3]], soft: .45, // [syllable, step, beats]; no syllable holds the last one
    song: { level: .16, words: [['om', 2, 3], ['na', 2, .5], ['ma', 3, .5], ['si', 4, 1], ['va', 5, 1], ['', 4, 1], ['ya', 3, 1], ['om', 5, 2.5], ['na', 5, .5], ['ma', 6, .5], ['si', 5, .5], ['va', 4, 1], ['', 3, 1], ['ya', 2, 2]] } },
  arab: { root: 146.8, beat: .56, cents: [0, 100, 400, 500, 700, 800, 1000, 1200], string: [.991, .5], level: .26, pair: 1.004, drone: .35, drum: [[0, 1], [.5, 0], [1.5, 0], [2, 1], [3, 0]],
    lines: [[[4, 1], [3, .5], [2, .5], [1, 1], [2, 1], [0, 4]], [[0, .5], [1, .5], [2, 1], [3, 1], [4, 1.5], [5, .5], [4, 3]], [[7, 1], [6, .5], [5, .5], [4, 1], [3, .5], [2, .5], [1, 1], [0, 3]], [[4, .5], [5, .5], [4, .5], [3, .5], [2, 1], [3, .5], [2, .5], [1, 1], [0, 3]]] },
  china: { root: 293.7, beat: .78, cents: [0, 200, 400, 700, 900, 1200, 1400, 1600], string: [.9972, .12], level: .42, drone: .25, bend: 1.03, flute: .05,
    lines: [[[4, 1], [3, .5], [2, .5], [1, 1], [2, 3]], [[5, 1.5], [4, .5], [3, 1], [4, 1], [2, .5], [1, .5], [0, 3]], [[2, .5], [3, .5], [4, 1], [5, 1], [7, 1], [6, .5], [5, 3.5]]] },
  srivijaya: { root: 261.6, beat: .5, cents: [0, 240, 480, 720, 960, 1200, 1440], bars: true, level: .15, drone: .3, flute: .04,
    lines: [[[0, 1], [2, 1], [3, 1], [2, 1], [4, 1], [3, 1], [2, 1], [1, 1]], [[5, 1], [4, 1], [3, 1], [4, 1], [2, 1], [3, 1], [1, 1], [0, 1]]] },
};
