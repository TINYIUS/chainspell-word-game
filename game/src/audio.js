// audio.js — WebAudio synth sounds. No audio files, no network:
// every effect is a small oscillator envelope built at play time.
'use strict';

let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    ctx = new AudioContext();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = !!value;
}

export function isMuted() {
  return muted;
}

/** One short tone: frequency, duration, wave shape, volume, slide-to. */
function tone(freq, dur, type = 'sine', vol = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  /** Tile picked up. */
  pick() { tone(520, 0.07, 'triangle', 0.08); },
  /** Tile put back. */
  drop() { tone(340, 0.06, 'triangle', 0.06); },
  /** Valid word: rising arpeggio, pitch climbs with the combo. */
  valid(combo = 1) {
    const base = 440 + Math.min(combo, 8) * 28;
    tone(base, 0.12, 'sine', 0.14);
    tone(base * 1.25, 0.12, 'sine', 0.14, null, 0.07);
    tone(base * 1.5, 0.2, 'sine', 0.16, null, 0.14);
  },
  /** Invalid word: dull low buzz. */
  invalid() { tone(150, 0.22, 'sawtooth', 0.09, 90); },
  /** Fever ignites: quick firework run. */
  fever() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.14, 'square', 0.07, null, i * 0.06));
  },
  /** Level up: bright two-note chime. */
  levelUp() {
    tone(660, 0.16, 'sine', 0.14);
    tone(990, 0.28, 'sine', 0.14, null, 0.12);
  },
  /** Quest word completed: golden fanfare. */
  quest() {
    [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, 'triangle', 0.11, null, i * 0.08));
  },
  /** Hint used: soft blip. */
  hint() { tone(880, 0.1, 'sine', 0.09, 660); },
  /** Shuffle: quick shuffle rattle. */
  shuffle() {
    tone(300, 0.05, 'triangle', 0.07);
    tone(420, 0.05, 'triangle', 0.07, null, 0.05);
    tone(540, 0.05, 'triangle', 0.07, null, 0.1);
  },
  /** Last 5 seconds tick. */
  tick() { tone(980, 0.05, 'square', 0.05); },
  /** Game over: gentle descending line. */
  gameOver() {
    [523, 440, 349, 262].forEach((f, i) => tone(f, 0.3, 'sine', 0.11, null, i * 0.16));
  },
};
