import { MUSIC } from '../data/music.js';

// where the mouth resonates for each sound, in Hz
const MOUTH = { o: [440, 800, 2500], a: [720, 1180, 2500], i: [310, 2150, 2850], m: [270, 900, 2100], n: [280, 1350, 2500], v: [280, 700, 2200], y: [290, 2150, 2850] };

export const orchestra = ctx => {
  const out = ctx.createGain(), rate = ctx.sampleRate; out.gain.value = 0; out.connect(ctx.destination);
  const noise = ctx.createBuffer(1, rate * 7, rate), n = noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  const hall = ctx.createBuffer(2, rate * 4, rate); for (const c of [0, 1]) { const h = hall.getChannelData(c); for (let i = 0; i < h.length; i++) h[i] = (Math.random() * 2 - 1) * (1 - i / h.length) ** 3; }
  const node = (type, set) => { const a = ctx['create' + type](); for (const [k, v] of Object.entries(set)) a[k] instanceof AudioParam ? a[k].value = v : a[k] = v; return a; };
  const chain = (...l) => l.reduce((a, b) => (a.connect(b), b));
  const water = node('Gain', { gain: 1 }); water.connect(out);
  // two swells that drift in and out of step
  [['lowpass', 340, .2, .08, .07], ['bandpass', 1000, .014, .009, .11]].forEach(([type, frequency, level, swing, speed]) => {
    const src = node('BufferSource', { buffer: noise, loop: true }), g = node('Gain', { gain: level }), lfo = node('Oscillator', { frequency: speed });
    chain(src, node('BiquadFilter', { type, frequency, Q: .5 }), g, water); chain(lfo, node('Gain', { gain: swing })).connect(g.gain); src.start(); lfo.start();
  });
  const far = node('BiquadFilter', { type: 'lowpass', frequency: 1700 }), echo = node('Convolver', { buffer: hall });
  chain(far, node('StereoPanner', { pan: .45 }), out); chain(far, node('Convolver', { buffer: hall }), node('Gain', { gain: .5 }), out);
  const score = node('Gain', { gain: 1 }); score.connect(out); chain(echo, node('Gain', { gain: .5 }), score);
  // a low, breathing drone under everything, like a tanpura heard through a wall
  const under = node('Gain', { gain: 1 }); under.connect(score); under.connect(echo);
  [[130.8, .02, .05], [196.2, .011, .037], [261.6, .008, .063]].forEach(([frequency, level, speed]) => {
    const o = node('Oscillator', { frequency }), g = node('Gain', { gain: level }), lfo = node('Oscillator', { frequency: speed });
    chain(o, g, under); chain(lfo, node('Gain', { gain: level * .5 })).connect(g.gain); o.start(); lfo.start();
  });
  // one stage per people; only one is faded up at a time
  const pluck = (hz, [hold, soft]) => { // a plucked string, worked out sample by sample
    const size = Math.round(rate / hz), b = ctx.createBuffer(1, rate * 3, rate), d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < size; i++) d[i] = last = last * soft + (Math.random() * 2 - 1) * (1 - soft);
    for (let i = size; i < d.length; i++) d[i] = hold * (d[i - size] * .5 + d[i - size + 1] * .5);
    const top = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0); for (let i = 0; i < d.length; i++) d[i] *= Math.min(1, (d.length - i) / rate) / top; return b;
  };
  const templePan = node('StereoPanner', { pan: -.18 });
  const templeTone = node('BiquadFilter', { type: 'lowpass', frequency: 3800, Q: .35 });
  chain(templeTone, templePan, score);
  const stages = Object.fromEntries(Object.entries(MUSIC).map(([name, m]) => {
    const g = node('Gain', { gain: 0 });
    g.connect(m.rhythm ? templeTone : score);
    chain(g, node('Gain', { gain: m.rhythm ? .37 : .5 }), echo);
    return [name, { ...m, name, g, sound: m.string && pluck(m.root, m.string),
      next: m.rest ? ctx.currentTime + 20 : 0, until: -999, line: 0, cycle: 0, chant: 0 }];
  }));
  let playing = null, level = 1;
  const note = (st, step, at, long, was = step) => { // was: the step before, which a vina slides from
    const ratio = 2 ** (st.cents[step] / 1200), g = node('Gain', { gain: 0 }); g.connect(st.g);
    if (st.bars) { // wooden bars, struck softly
      [[1, 1, .75], [3.93, .2, .16], [9.2, .05, .05]].forEach(([r, loud, dies]) => { const o = node('Oscillator', { frequency: st.root * ratio * r }), q = node('Gain', { gain: 0 }); q.gain.setValueAtTime(0, at); q.gain.linearRampToValueAtTime(loud * st.level, at + .008); q.gain.exponentialRampToValueAtTime(.0001, at + dies); chain(o, q, g); o.start(at); o.stop(at + dies); }); g.gain.value = 1; return;
    }
    if (st.pair) { const two = node('BufferSource', { buffer: st.sound, playbackRate: ratio * st.pair }); two.connect(g); two.start(at + .012); } // strings tuned in pairs
    const src = node('BufferSource', { buffer: st.sound }); src.playbackRate.value = ratio;
    if (st.bend && long >= 1) { src.playbackRate.setValueAtTime(ratio * st.bend, at); src.playbackRate.linearRampToValueAtTime(ratio, at + .16); }
    if (st.glide) { // the finger slides along the string, and on long notes rocks upon the fret
      const from = 2 ** (st.cents[was] / 1200), rate = src.playbackRate; rate.setValueAtTime(was === step ? ratio * .985 : from + (ratio - from) * .35, at); rate.setTargetAtTime(ratio, at + .02, .045);
      if (long >= 1.5) { const rock = node('Oscillator', { frequency: 4.6 }), deep = node('Gain', { gain: 0 }); deep.gain.setValueAtTime(0, at + .5); deep.gain.linearRampToValueAtTime(ratio * .007, at + 1); rock.connect(deep); deep.connect(rate); rock.start(at); rock.stop(at + long * st.beat + 1); }
    }
    g.gain.setValueAtTime(st.level * (.8 + Math.random() * .3), at); g.gain.setValueAtTime(st.level * .8, at + Math.max(.5, long * st.beat)); g.gain.linearRampToValueAtTime(0, at + Math.max(.5, long * st.beat) + 1.1); src.connect(g); src.start(at);
  };
  const breathe = (st, line, at) => { // a bamboo flute, following the tune with fewer, longer notes
    const o = node('Oscillator', { type: 'triangle' }), g = node('Gain', { gain: 0 }), sing = node('Oscillator', { frequency: 4.8 }), air = node('BufferSource', { buffer: noise, loop: true }), tone = node('BiquadFilter', { type: 'bandpass', Q: 5 }), hush = node('Gain', { gain: .5 });
    const first = at; let hz = 0; o.frequency.setValueAtTime(st.root * 2, at);
    for (const [step, long] of line) { if (long >= 1) { hz = st.root * (st.root < 280 ? 2 : 1) * 2 ** (st.cents[step] / 1200); o.frequency.setTargetAtTime(hz, at, .035); tone.frequency.setTargetAtTime(hz * 2, at, .035); g.gain.setTargetAtTime(st.flute, at, .09); g.gain.setTargetAtTime(st.flute * .55, at + long * st.beat * .75, .1); } at += long * st.beat; }
    g.gain.setTargetAtTime(0, at - .1, .22); chain(sing, node('Gain', { gain: 5 }), o.detune); chain(o, node('BiquadFilter', { type: 'lowpass', frequency: 1800 }), g, st.g); chain(air, tone, hush, g); [o, sing, air].forEach(v => { v.start(first); v.stop(at + 1.6); });
  };
  const sing = (st, at) => { // a few low voices singing words: a buzz, shaped by three resonances that move as a mouth does
    const { words, level } = st.song, first = at, g = node('Gain', { gain: 0 }), waver = node('Oscillator', { frequency: 4.9 }), sway = node('Gain', { gain: 9 });
    const voices = [-8, 0, 7].map(detune => node('Oscillator', { type: 'sawtooth', detune })), hiss = node('BufferSource', { buffer: noise, loop: true }), teeth = node('Gain', { gain: 0 });
    const mouth = [[90, 1], [110, .8], [170, .4]].map(([width, gain]) => { const f = node('BiquadFilter', { type: 'bandpass' }), q = node('Gain', { gain }); voices.forEach(v => v.connect(f)); chain(f, q, g); return { f, width }; });
    const shape = (sound, when, quick) => MOUTH[sound].forEach((hz, i) => { const { f, width } = mouth[i]; f.frequency.setTargetAtTime(hz, when, quick); f.Q.setTargetAtTime(hz / width, when, quick); });
    const loud = (to, when, quick) => g.gain.setTargetAtTime(to * level, when, quick);
    shape('o', at, .001);
    for (const [word, step, beats] of words) {
      const long = beats * st.beat, hz = st.root * 2 ** (st.cents[step] / 1200), [opens, vowel] = word;
      for (const v of voices) at === first ? v.frequency.setValueAtTime(hz, at) : v.frequency.setTargetAtTime(hz, at - .04, .05);
      if (word === 'om') { shape('o', at, .03); loud(.9, at, .12); shape('m', at + long * .55, .09); loud(.5, at + long * .55, .12); loud(.1, at + long - .2, .06); }
      else if (word) { // the consonant comes just before the beat, the vowel on it
        const from = at - ({ s: .16, n: .2, m: .2 }[opens] ?? .12);
        if (opens === 's') { loud(0, from - .02, .015); teeth.gain.setTargetAtTime(level * .4, from, .02); teeth.gain.setTargetAtTime(0, at - .01, .012); } else { shape(opens, from, .015); loud({ y: .6, v: .12 }[opens] ?? 1, from, .018); }
        shape(vowel, at, opens === 'y' ? .05 : .022); loud(1, at, .035);
      }
      at += long;
    }
    loud(0, at - .6, .3); waver.connect(sway); chain(hiss, node('BiquadFilter', { type: 'bandpass', frequency: 4600, Q: 1.2 }), teeth, st.g); g.connect(st.g);
    voices.forEach(v => sway.connect(v.detune)); for (const v of [...voices, waver, hiss]) { v.start(first); v.stop(at + 2); }
    return at;
  };
  const thump = (st, at, kind) => { // 1, 0: frame drum, low and rim. 2: big drum. 3, 4: the small waisted drum, whose pitch bends
    const deep = kind;
    const o = node('Oscillator', { frequency: deep ? 112 : 260 }), g = node('Gain', { gain: 0 }); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(deep ? .2 : .06, at + .005); g.gain.exponentialRampToValueAtTime(.0001, at + (deep ? .34 : .09)); o.frequency.setValueAtTime(deep ? 112 : 260, at); o.frequency.exponentialRampToValueAtTime(deep ? 62 : 210, at + .12); chain(o, g, st.g); o.start(at); o.stop(at + .4);
  };
  // The lower drum has a round low head and a firmer edge. The higher
  // hourglass drum has a short skin attack and a small upward pitch bend.
  const skin = (st, at, kind, accent) => {
    const low = kind === 2, rim = kind === 5;
    const base = low ? 93 : rim ? 146 : kind === 3 ? 238 : 285;
    const length = low ? .48 : rim ? .22 : .17;
    const strike = node('Gain', { gain: 0 });
    strike.gain.setValueAtTime(0, at);
    strike.gain.linearRampToValueAtTime(accent * (low ? .28 : .18), at + .006);
    strike.gain.exponentialRampToValueAtTime(.0001, at + length);
    strike.connect(st.g);
    for (const [ratio, gain] of [[1, .7], [1.99, .24], [3.04, .08], [4.18, .035]]) {
      const tone = node('Oscillator', { frequency: base * ratio });
      tone.frequency.setValueAtTime(base * ratio, at);
      tone.frequency.exponentialRampToValueAtTime(base * ratio * (low || rim ? .91 : 1.08), at + length / 2);
      chain(tone, node('Gain', { gain }), strike);
      tone.start(at); tone.stop(at + length);
    }
    const attack = node('BufferSource', { buffer: noise }), touch = node('Gain', { gain: .34 });
    touch.gain.setValueAtTime(.34, at);
    touch.gain.exponentialRampToValueAtTime(.005, at + .038);
    chain(attack, node('BiquadFilter', { type: 'bandpass', frequency: rim ? 1200 : 780, Q: 1 }), touch, strike);
    attack.start(at, Math.random() * 5, .045);
  };
  const temple = st => {
    const start = st.next, cycle = st.cycle++;
    if (start >= st.chant && start > st.until) {
      st.until = sing(st, start + st.beat * 2) + 1;
      const [least, most] = st.song.rest;
      st.chant = st.until + least + Math.random() * (most - least);
    }
    const singing = start < st.until;
    for (const [pulse, kind, accent] of st.rhythm[cycle % st.rhythm.length]) {
      skin(st, start + pulse * st.beat, kind, accent * (singing ? .75 : 1));
    }
    if (!singing && cycle % 3 === 1) {
      const line = st.lines[st.line++ % st.lines.length];
      breathe(st, line, start);
      note(st, line[0][0], start, 1.5);
      note(st, line[4][0], start + 4 * st.beat, 1.5);
    }
    st.next = start + st.beat * 8;
  };
  const rarely = st => {
    let at = st.next, was;
    for (const [step, long] of st.lines[st.line]) { note(st, step, at, long, was); was = step; at += long * st.beat; }
    st.line = (st.line + 1) % st.lines.length;
    const [least, most] = st.rest; st.until = at + 1; st.next = at + least + Math.random() * (most - least);
  };
  return {
    out,
    cue(name, gap = 0) { // this music is wanted now: it need not wait, unless it was heard less than `gap` seconds ago
      const st = stages[name]; if (ctx.currentTime <= st.until + gap) return;
      if (st.song) st.chant = 0;
      else if (st.rest) st.next = 0;
    },
    turn(yaw) {
      const at = ctx.currentTime;
      templePan.pan.setTargetAtTime(.55 * Math.sin(-.35 - yaw), at, .13);
      templeTone.frequency.setTargetAtTime(3100 + 800 * Math.cos(-.35 - yaw), at, .13);
    },
    musicLevel(to) {
      if (to === level) return;
      level = to; score.gain.setTargetAtTime(to, ctx.currentTime, .035);
    },
    mood(name) { // the old music sinks as the new one rises
      if (playing?.name === name) return; const at = ctx.currentTime; playing = stages[name]; playing.next = Math.max(playing.next, at + 1);
      for (const st of Object.values(stages)) { const q = st.g.gain; q.cancelScheduledValues(at); q.setValueAtTime(q.value, at); q.linearRampToValueAtTime(st === playing ? 1 : 0, at + (st.rhythm ? 1.25 : 3.5)); }
      under.gain.cancelScheduledValues(at); under.gain.setValueAtTime(under.gain.value, at); under.gain.linearRampToValueAtTime(playing.drone, at + 3.5);
      water.gain.cancelScheduledValues(at); water.gain.setValueAtTime(water.gain.value, at); water.gain.linearRampToValueAtTime(playing.sea ?? 1, at + 2);
    },
    play(until = ctx.currentTime + 1.5) { // keep a phrase or so written ahead
      const st = playing; if (!st) return; if (st.next < ctx.currentTime) st.next = ctx.currentTime + .1;
      while (st.next < until) {
        if (st.rhythm) { temple(st); continue; }
        if (st.rest) { rarely(st); continue; }
        const start = st.next, line = st.lines[st.line], beats = line.reduce((sum, [, long]) => sum + long, 0); let at = start, was;
        for (const [step, long] of line) { note(st, step, at, long, was); was = step; if (st.bars && step + 1 < st.cents.length) note(st, step > 2 ? step - 2 : step + 2, at + st.beat / 2, 1); at += long * st.beat; }
        if (st.drum) for (let b = 0; b < beats; b += 4) st.drum.forEach(([q, kind]) => b + q < beats && thump(st, start + (b + q) * st.beat, kind));
        if (st.flute && (st.turn = !st.turn)) breathe(st, line, start);
        st.line = (st.line + 1 + Math.floor(Math.random() * (st.lines.length - 1))) % st.lines.length;
        st.next = start + (beats + (st.bars ? 0 : 1.5)) * st.beat;
      }
    },
    fade(to, over) { const g = out.gain, at = ctx.currentTime; g.cancelScheduledValues(at); g.setValueAtTime(g.value, at); g.linearRampToValueAtTime(to, at + over); },
    conch() { // blown as the ship comes in
      const at = ctx.currentTime + .2, long = 4.2, g = node('Gain', { gain: 0 }), low = node('BiquadFilter', { type: 'lowpass', frequency: 500, Q: 2 }), shake = node('Oscillator', { frequency: 5 }), depth = node('Gain', { gain: 2.2 });
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.045, at + .9); g.gain.setValueAtTime(.045, at + 2.8); g.gain.linearRampToValueAtTime(0, at + long);
      low.frequency.setValueAtTime(350, at); low.frequency.linearRampToValueAtTime(1000, at + 1.2); low.frequency.linearRampToValueAtTime(400, at + long);
      for (const [ratio, type] of [[1, 'sawtooth'], [1.004, 'triangle']]) { const o = node('Oscillator', { type, frequency: 185 * ratio }); o.frequency.setValueAtTime(185 * ratio, at); o.frequency.exponentialRampToValueAtTime(196.2 * ratio, at + .8); shake.connect(depth); depth.connect(o.frequency); o.connect(low); o.start(at); o.stop(at + long); }
      chain(low, g, far); shake.start(at); shake.stop(at + long);
    },
    bell(level = 1) { // a great bronze temple bell: deep hum, long tail, each partial a close pair that beats
      const at = ctx.currentTime + .03;
      [[.5, .55, 11], [1, .42, 8], [1.19, .2, 5.5], [1.5, .1, 4], [2, .26, 4.5], [2.52, .09, 2.2], [3.01, .08, 1.7], [4.17, .05, .9]].forEach(([ratio, loud, long]) => {
        for (const off of [-.32, .32]) {
          const o = node('Oscillator', { frequency: 261.6 * ratio + off }), g = node('Gain', { gain: 0 });
          g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(loud * .2 * level, at + .012); g.gain.exponentialRampToValueAtTime(.0001, at + long);
          chain(o, g, far); o.start(at); o.stop(at + long);
        }
      });
    },
    splash(pan, level, pitch = 750, long = .5) {
      const at = ctx.currentTime, src = node('BufferSource', { buffer: noise }), f = node('BiquadFilter', { type: 'bandpass', frequency: pitch, Q: .8 }), g = node('Gain', { gain: 0 });
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(level, at + long * .25); g.gain.exponentialRampToValueAtTime(.0001, at + long); f.frequency.exponentialRampToValueAtTime(pitch * .5, at + long);
      chain(src, f, g, node('StereoPanner', { pan }), out); src.start(at, Math.random() * 5, long);
    },
    creak(pan, level) { // old timber
      const at = ctx.currentTime, long = .5 + Math.random() * .4, o = node('Oscillator', { type: 'sawtooth', frequency: 62 }), g = node('Gain', { gain: 0 });
      o.frequency.linearRampToValueAtTime(88 + Math.random() * 20, at + long * .6); o.frequency.linearRampToValueAtTime(58, at + long);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(level, at + long * .4); g.gain.linearRampToValueAtTime(0, at + long);
      chain(o, node('BiquadFilter', { type: 'bandpass', frequency: 620, Q: 5 }), g, node('StereoPanner', { pan }), out); o.start(at); o.stop(at + long);
    },
  };
};
