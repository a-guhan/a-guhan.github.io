export const surf = audio => {
  const out = audio.createGain();
  out.gain.value = 0;
  out.connect(audio.destination);

  const noise = audio.createBuffer(1, audio.sampleRate * 7, audio.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const band = (source, destination, type, hz, level, q = .55) => {
    const filter = audio.createBiquadFilter(), gain = audio.createGain();
    filter.type = type;
    filter.frequency.value = hz;
    filter.Q.value = q;
    gain.gain.value = level;
    source.connect(filter).connect(gain).connect(destination);
    return { filter, gain: gain.gain };
  };

  const wash = audio.createBufferSource();
  wash.buffer = noise;
  wash.loop = true;
  const deep = band(wash, out, 'lowpass', 200, .27);
  const edge = band(wash, out, 'bandpass', 1160, .037, .75);
  const tide = audio.createOscillator(), sway = audio.createGain();
  tide.frequency.value = .145;
  sway.gain.value = .037;
  tide.connect(sway).connect(deep.gain);
  tide.start();
  wash.start();

  let last = -Infinity;
  return {
    fade(on) { out.gain.setTargetAtTime(on ? .76 : 0, audio.currentTime, .095); },
    follow(lift, foam) {
      const at = audio.currentTime;
      if (at - last < .055) return;
      last = at;
      deep.gain.setTargetAtTime(.22 + .23 * lift, at, .095);
      deep.filter.frequency.setTargetAtTime(145 + 135 * lift, at, .16);
      edge.gain.setTargetAtTime(.032 + .12 * foam, at, .075);
      edge.filter.frequency.setTargetAtTime(820 + 790 * foam, at, .09);
    },
    crash(pan, force) {
      const at = audio.currentTime, hit = audio.createBufferSource(), place = audio.createStereoPanner();
      hit.buffer = noise;
      place.pan.value = pan;
      place.connect(out);

      const thump = band(hit, place, 'lowpass', 320, 0);
      thump.gain.setValueAtTime(0, at);
      thump.gain.linearRampToValueAtTime(.71 * force, at + .053);
      thump.gain.exponentialRampToValueAtTime(.027, at + .55);
      thump.gain.exponentialRampToValueAtTime(.001, at + 1.2);
      thump.filter.frequency.exponentialRampToValueAtTime(115, at + .83);

      const spray = band(hit, place, 'bandpass', 1920, 0, .48);
      spray.gain.setValueAtTime(0, at);
      spray.gain.linearRampToValueAtTime(.37 * force, at + .028);
      spray.gain.exponentialRampToValueAtTime(.09, at + .37);
      spray.gain.exponentialRampToValueAtTime(.001, at + 1.62);
      spray.filter.frequency.exponentialRampToValueAtTime(570, at + 1.57);
      hit.onended = () => place.disconnect();
      hit.start(at, Math.random() * 4.6, 1.65);
    },
  };
};
