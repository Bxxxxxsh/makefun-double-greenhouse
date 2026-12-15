// Tiny synthesized sound: no audio files, just WebAudio oscillators shaped
// into a glasshouse chime, a soft thud, a hint shimmer and a small fanfare.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const t = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggle() { muted = !muted; return muted; },
  /** A find: two glassy notes, rising with the streak. */
  found(streak = 1) {
    const base = 660 * Math.pow(2, Math.min(streak - 1, 6) / 12);
    tone(base, 0, 0.34, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.42, 'sine', 0.14);
    tone(base * 2, 0.14, 0.5, 'triangle', 0.07);
  },
  miss() {
    tone(150, 0, 0.22, 'triangle', 0.16);
    tone(104, 0.03, 0.3, 'sine', 0.14);
  },
  hint() {
    tone(1180, 0, 0.5, 'sine', 0.08);
    tone(1560, 0.1, 0.55, 'sine', 0.07);
    tone(2090, 0.2, 0.6, 'sine', 0.05);
  },
  clear() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.55, 'triangle', 0.15));
  },
  win() {
    [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.7, 'triangle', 0.15));
  },
  over() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.17, 0.5, 'sine', 0.13));
  },
  /** A soft wooden click for buttons. */
  click() { tone(840, 0, 0.09, 'triangle', 0.07); },
};
