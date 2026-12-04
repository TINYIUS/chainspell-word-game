// Chainspell — all sound is a tiny WebAudio synth: no audio files, no
// network. A pluck when a tile is picked, a chime when a word is woven,
// a fanfare when a quest is done, a low buzz when a guess fails, a tick
// when time runs low.
export class Sound {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  /** Create the audio context on the first user gesture (browsers demand it). */
  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    } catch {
      this.ctx = null;
    }
  }

  tone(freq, when, dur, type, vol) {
    if (!this.ctx || this.muted) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      const t0 = this.ctx.currentTime + when;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    } catch {
      // Sound is garnish: never let it break the game.
    }
  }

  /** Short pluck, pitch rising with the tile's place in the word. */
  pluck(step) {
    this.tone(320 * Math.pow(1.059, step), 0, 0.18, 'triangle', 0.16);
  }

  /** Happy arpeggio when a word is woven in. */
  chime(chain) {
    const base = 523.25;
    const notes = [1, 1.25, 1.5, 2];
    for (let i = 0; i < notes.length; i += 1) {
      this.tone(base * notes[i], i * 0.07, 0.35, 'sine', 0.14);
    }
    if (chain >= 3) this.tone(base * 2.5, 0.3, 0.5, 'sine', 0.12);
  }

  /** Bright fanfare when a quest is completed. */
  quest() {
    const base = 659.25;
    const notes = [1, 1.25, 1.5, 2, 2.5];
    for (let i = 0; i < notes.length; i += 1) {
      this.tone(base * notes[i], i * 0.08, 0.4, 'triangle', 0.14);
    }
  }

  /** Low buzz when a guess is not a word. */
  buzz() {
    this.tone(140, 0, 0.25, 'sawtooth', 0.1);
    this.tone(105, 0.05, 0.3, 'sawtooth', 0.08);
  }

  /** Tick in the last ten seconds. */
  tick() {
    this.tone(880, 0, 0.06, 'square', 0.05);
  }

  /** Soft thud when the game ends. */
  over() {
    this.tone(392, 0, 0.4, 'triangle', 0.14);
    this.tone(311, 0.15, 0.5, 'triangle', 0.14);
    this.tone(262, 0.3, 0.7, 'triangle', 0.12);
  }
}
