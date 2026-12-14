import { MUSIC } from '../data/music.js';

export const orchestra = ctx => {
  const out = ctx.createGain(), rate = ctx.sampleRate; out.gain.value = 0; out.connect(ctx.destination);
  const noise = ctx.createBuffer(1, rate * 7, rate), n = noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  const hall = ctx.createBuffer(2, rate * 4, rate); for (const c of [0, 1]) { const h = hall.getChannelData(c); for (let i = 0; i < h.length; i++) h[i] = (Math.random() * 2 - 1) * (1 - i / h.length) ** 3; }
  const node = (type, set) => { const a = ctx['create' + type](); for (const [k, v] of Object.entries(set)) a[k] instanceof AudioParam ? a[k].value = v : a[k] = v; return a; };
  const chain = (...l) => l.reduce((a, b) => (a.connect(b), b));
  // two swells that drift in and out of step
  [['lowpass', 380, .36, .13, .07], ['bandpass', 1300, .04, .026, .11]].forEach(([type, frequency, level, swing, speed]) => {
    const src = node('BufferSource', { buffer: noise, loop: true }), g = node('Gain', { gain: level }), lfo = node('Oscillator', { frequency: speed });
    chain(src, node('BiquadFilter', { type, frequency, Q: .5 }), g, out); chain(lfo, node('Gain', { gain: swing })).connect(g.gain); src.start(); lfo.start();
  });
  const far = node('BiquadFilter', { type: 'lowpass', frequency: 1700 }), echo = node('Convolver', { buffer: hall });
  chain(far, node('StereoPanner', { pan: .45 }), out); chain(far, echo, node('Gain', { gain: .5 }), out);
  // a low, breathing drone under everything, like a tanpura heard through a wall
  const under = node('Gain', { gain: 1 }); under.connect(out); under.connect(echo);
  [[130.8, .02, .05], [196.2, .011, .037], [261.6, .008, .063]].forEach(([frequency, level, speed]) => {
    const o = node('Oscillator', { frequency }), g = node('Gain', { gain: level }), lfo = node('Oscillator', { frequency: speed });
    chain(o, g, under); chain(lfo, node('Gain', { gain: level * .5 })).connect(g.gain); o.start(); lfo.start();
  });
  // one stage per people; only one is faded up at a time
  const pluck = (hz, [hold, soft]) => { // a plucked string, worked out sample by sample
    const size = Math.round(rate / hz), b = ctx.createBuffer(1, rate * 3, rate), d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < size; i++) d[i] = last = last * soft + (Math.random() * 2 - 1) * (1 - soft);
    for (let i = size; i < d.length; i++) d[i] = hold * (d[i - size] * .5 + d[i - size + 1 - (i === size ? 0 : 0)] * .5);
    const top = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0); for (let i = 0; i < d.length; i++) d[i] *= Math.min(1, (d.length - i) / rate) / top; return b;
  };
  const stages = Object.fromEntries(Object.entries(MUSIC).map(([name, m]) => { const g = node('Gain', { gain: 0 }); g.connect(out); chain(g, node('Gain', { gain: .5 }), echo); return [name, { ...m, name, g, sound: m.string && pluck(m.root, m.string), next: 0, line: 0 }]; }));
  let playing = null;
  const note = (st, step, at, long) => {
    const ratio = 2 ** (st.cents[step] / 1200), g = node('Gain', { gain: 0 }); g.connect(st.g);
    if (st.bars) { // wooden bars, struck softly
      [[1, 1, .75], [3.93, .2, .16], [9.2, .05, .05]].forEach(([r, loud, dies]) => { const o = node('Oscillator', { frequency: st.root * ratio * r }), q = node('Gain', { gain: 0 }); q.gain.setValueAtTime(0, at); q.gain.linearRampToValueAtTime(loud * st.level, at + .008); q.gain.exponentialRampToValueAtTime(.0001, at + dies); chain(o, q, g); o.start(at); o.stop(at + dies); }); g.gain.value = 1; return;
    }
    if (st.pair) { const two = node('BufferSource', { buffer: st.sound, playbackRate: ratio * st.pair }); two.connect(g); two.start(at + .012); } // strings tuned in pairs
    const src = node('BufferSource', { buffer: st.sound }); src.playbackRate.value = ratio;
    if (st.bend && long >= 1) { src.playbackRate.setValueAtTime(ratio * st.bend, at); src.playbackRate.linearRampToValueAtTime(ratio, at + .16); }
    g.gain.setValueAtTime(st.level * (.8 + Math.random() * .3), at); g.gain.setValueAtTime(st.level * .8, at + Math.max(.5, long * st.beat)); g.gain.linearRampToValueAtTime(0, at + Math.max(.5, long * st.beat) + 1.1); src.connect(g); src.start(at);
  };
  const breathe = (st, line, at) => { // a bamboo flute, following the tune with fewer, longer notes
    const o = node('Oscillator', { type: 'triangle' }), g = node('Gain', { gain: 0 }), sing = node('Oscillator', { frequency: 4.8 }), air = node('BufferSource', { buffer: noise, loop: true }), tone = node('BiquadFilter', { type: 'bandpass', Q: 5 }), hush = node('Gain', { gain: .5 });
    const first = at; let hz = 0; o.frequency.setValueAtTime(st.root * 2, at);
    for (const [step, long] of line) { if (long >= 1) { hz = st.root * (st.root < 280 ? 2 : 1) * 2 ** (st.cents[step] / 1200); o.frequency.setTargetAtTime(hz, at, .035); tone.frequency.setTargetAtTime(hz * 2, at, .035); g.gain.setTargetAtTime(st.flute, at, .09); g.gain.setTargetAtTime(st.flute * .55, at + long * st.beat * .75, .1); } at += long * st.beat; }
    g.gain.setTargetAtTime(0, at - .1, .22); chain(sing, node('Gain', { gain: 5 }), o.detune); chain(o, node('BiquadFilter', { type: 'lowpass', frequency: 1800 }), g, st.g); chain(air, tone, hush, g); [o, sing, air].forEach(v => { v.start(first); v.stop(at + 1.6); });
  };
  const thump = (st, at, kind) => { // 1, 0: frame drum, low and rim. 2: big drum. 3, 4: the small waisted drum, whose pitch bends
    if (kind > 1) { const [a, b, loud, dies] = [, , [96, 64, .2, .5], [250, 300, .06, .16], [215, 330, .075, .26]][kind], o = node('Oscillator', { frequency: a }), g = node('Gain', { gain: 0 }); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(loud, at + .006); g.gain.exponentialRampToValueAtTime(.0001, at + dies); o.frequency.setValueAtTime(a, at); o.frequency.exponentialRampToValueAtTime(b, at + dies * .7); chain(o, g, st.g); o.start(at); o.stop(at + dies + .05); return; }
    const deep = kind;
    const o = node('Oscillator', { frequency: deep ? 112 : 260 }), g = node('Gain', { gain: 0 }); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(deep ? .2 : .06, at + .005); g.gain.exponentialRampToValueAtTime(.0001, at + (deep ? .34 : .09)); o.frequency.setValueAtTime(deep ? 112 : 260, at); o.frequency.exponentialRampToValueAtTime(deep ? 62 : 210, at + .12); chain(o, g, st.g); o.start(at); o.stop(at + .4);
  };
  return {
    out,
    mood(name) { // the old music sinks as the new one rises
      if (playing?.name === name) return; const at = ctx.currentTime; playing = stages[name]; playing.next = Math.max(playing.next, at + 1);
      for (const st of Object.values(stages)) { const q = st.g.gain; q.cancelScheduledValues(at); q.setValueAtTime(q.value, at); q.linearRampToValueAtTime(st === playing ? 1 : 0, at + 3.5); }
      under.gain.cancelScheduledValues(at); under.gain.setValueAtTime(under.gain.value, at); under.gain.linearRampToValueAtTime(playing.drone, at + 3.5);
    },
    play(until = ctx.currentTime + 1.5) { // keep a phrase or so written ahead
      const st = playing; if (!st) return; if (st.next < ctx.currentTime) st.next = ctx.currentTime + .1;
      while (st.next < until) {
        const line = st.lines[st.line]; let at = st.next, beats = 0; st.line = (st.line + 1 + Math.floor(Math.random() * (st.lines.length - 1))) % st.lines.length;
        for (const [step, long] of line) { note(st, step, at, long); if (st.bars && step + 1 < st.cents.length) note(st, step > 2 ? step - 2 : step + 2, at + st.beat / 2, 1); at += long * st.beat; beats += long; }
        if (st.drum) for (let b = 0; b < beats; b += 4) st.drum.forEach(([q, deep]) => b + q < beats && thump(st, st.next + (b + q) * st.beat, deep));
        if (st.flute && (st.turn = !st.turn)) breathe(st, line, st.next);
        st.next = at + (st.bars ? 0 : st.beat * 1.5);
      }
    },
    fade(to, over) { const g = out.gain, at = ctx.currentTime; g.cancelScheduledValues(at); g.setValueAtTime(g.value, at); g.linearRampToValueAtTime(to, at + over); },
    conch() { // blown as the ship comes in
      const at = ctx.currentTime + .2, long = 4.2, g = node('Gain', { gain: 0 }), low = node('BiquadFilter', { type: 'lowpass', frequency: 500, Q: 2 }), shake = node('Oscillator', { frequency: 5 }), depth = node('Gain', { gain: 2.2 });
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.085, at + .9); g.gain.setValueAtTime(.085, at + 2.8); g.gain.linearRampToValueAtTime(0, at + long);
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
