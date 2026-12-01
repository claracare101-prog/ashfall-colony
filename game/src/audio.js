// Every sound is an oscillator. The audio clock schedules sound only.
export function createAudio(initiallyMuted = false) {
  let context, master;
  let muted = initiallyMuted, melodyStep = 0, melodyTimer = 0;
  const notes = [130.81, 196, 261.63, 174.61, 146.83, 220, 196, 164.81];
  function wake() {
    if (muted) return;
    if (!context) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      try {
        context = new Audio(); master = context.createGain();
        master.gain.value = muted ? 0 : 0.18; master.connect(context.destination);
      } catch { context = null; muted = true; return; }
    }
    if (context.state === 'suspended') context.resume().catch(() => {});
  }
  function tone(frequency, duration, wave = 'sine', volume = 0.3, slide = 1) {
    if (!context || muted) return;
    const start = context.currentTime, oscillator = context.createOscillator(), gain = context.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, frequency * slide), start + duration);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(gain); gain.connect(master);
    oscillator.start(start); oscillator.stop(start + duration + 0.02);
  }
  return {
    wake, get muted() { return muted; },
    toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.18; return muted; },
    play(kind) {
      if (kind === 'gather') { tone(520, 0.12, 'triangle', 0.4, 1.6); tone(780, 0.22, 'sine', 0.2); }
      if (kind === 'build') { tone(110, 0.22, 'triangle', 0.7, 0.7); tone(330, 0.45, 'sine', 0.3, 1.5); }
      if (kind === 'hit') tone(90, 0.18, 'sawtooth', 0.3, 0.35);
      if (kind === 'swing') tone(250, 0.1, 'triangle', 0.3, 0.2);
      if (kind === 'night') { tone(146.83, 1.4, 'sine', 0.25); tone(155.56, 1.7, 'sine', 0.2); }
      if (kind === 'eat') tone(380, 0.2, 'triangle', 0.3, 1.3);
      if (kind === 'over') tone(120, 1.8, 'triangle', 0.4, 0.4);
    },
    update(dt, night) {
      melodyTimer -= dt;
      if (melodyTimer <= 0) { melodyTimer = night ? 3.2 : 2.4; tone(notes[melodyStep++ % notes.length] * (night ? 0.5 : 1), 2.2, 'sine', 0.055); }
    },
  };
}
