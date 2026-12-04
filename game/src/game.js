// Chainspell — the game state machine: rack, chain rule, chain tiers, Rune
// tile, quests, submit, hints, timer, and the end of the round. No DOM here
// except through render.js.
import { GAME_SECONDS, HINTS_PER_GAME, MIN_WORD, TARGET_SCORE } from './config.js';
import { findWords, isWord } from './words.js';
import { Rack } from './rack.js';
import { scoreWord } from './scoring.js';
import { drawQuests } from './quests.js';
import { Sound } from './audio.js';
import { mulberry32 } from './random.js';
import * as view from './render.js';

export class Game {
  constructor(seed) {
    this.rng = mulberry32(seed ?? (Date.now() % 2147483647));
    this.sound = new Sound();
    this.reset();
  }

  reset() {
    this.rack = new Rack(this.rng);
    this.rack.deal();
    this.picked = []; // rack indexes picked, in order
    this.score = 0;
    this.chain = 0; // words in the current chain
    this.longestChain = 0;
    this.chainLetter = null; // next word must start with this
    this.log = [];
    this.quests = drawQuests(this.rng);
    this.questIndex = 0;
    this.questsDone = 0;
    this.hintsLeft = HINTS_PER_GAME;
    this.timeLeft = GAME_SECONDS;
    this.target = TARGET_SCORE;
    this.over = false;
    this.timer = null;
  }

  currentWord() {
    return this.picked.map((i) => this.rack.tiles[i]).join('');
  }

  /** True when the word being built uses the ★ Rune tile. */
  runeUsed() {
    return this.picked.includes(this.rack.runeIndex);
  }

  pick(index) {
    if (this.over) return;
    if (this.picked.includes(index)) {
      this.picked = this.picked.filter((i) => i !== index);
    } else {
      this.picked.push(index);
      this.sound.pluck(this.picked.length);
    }
    this.refresh();
  }

  typeLetter(letter) {
    if (this.over) return;
    const idx = this.rack.tiles.findIndex(
      (t, i) => t === letter && !this.picked.includes(i),
    );
    if (idx >= 0) this.pick(idx);
  }

  backspace() {
    if (this.over) return;
    this.picked.pop();
    this.refresh();
  }

  clear() {
    if (this.over) return;
    this.picked = [];
    this.refresh();
  }

  shuffle() {
    if (this.over) return;
    this.rack.shuffle();
    this.picked = [];
    this.refresh();
  }

  hint() {
    if (this.over || this.hintsLeft <= 0) return;
    const options = findWords(this.rack.tiles, this.chainLetter);
    if (options.length === 0) {
      view.feedback('No word fits this rack — shuffle and try again!', 'bad');
      this.sound.buzz();
      return;
    }
    this.hintsLeft -= 1;
    const word = options[0];
    // The hint prices the word the way the player can best play it: with
    // the Rune tile, when the word holds the Rune's letter.
    const runeLetter = word.includes(this.rack.tiles[this.rack.runeIndex])
      ? this.rack.tiles[this.rack.runeIndex] : null;
    const runeNote = runeLetter ? ' — use the ★ Rune tile!' : '';
    view.feedback(`Hint: try “${word}” (+${scoreWord(word, this.chain + 1, runeLetter).total} pts)${runeNote}`, 'good');
    this.sound.pluck(1);
    this.refresh();
  }

  /** Live price of the word being built, for the preview line. */
  previewCurrent() {
    const word = this.currentWord();
    if (!word) return { text: 'Pick letters — the preview prices your word live.', kind: '' };
    if (word.length < MIN_WORD) return { text: `“${word}” — words need ${MIN_WORD}+ letters.`, kind: '' };
    if (this.chainLetter && word[0] !== this.chainLetter) {
      return { text: `The chain needs “${this.chainLetter}” first — “${word}” won't link.`, kind: 'bad' };
    }
    if (!isWord(word)) return { text: `“${word}” is not in the wordbook.`, kind: 'bad' };
    const runeLetter = this.runeUsed() ? this.rack.tiles[this.rack.runeIndex] : null;
    const { base, mult, tier, total } = scoreWord(word, this.chain + 1, runeLetter);
    const runeNote = runeLetter ? ' ★ Rune doubles a letter!' : '';
    const tierNote = mult > 1 ? ` ×${mult} ${tier} chain` : '';
    return { text: `“${word}” → ${base} base${tierNote} = +${total}${runeNote}`, kind: 'good' };
  }

  submit() {
    if (this.over) return;
    const word = this.currentWord();
    if (word.length < MIN_WORD) {
      view.feedback(`Too short — words need ${MIN_WORD}+ letters.`, 'bad');
      view.shakeTray();
      this.sound.buzz();
      return;
    }
    if (this.chainLetter && word[0] !== this.chainLetter) {
      view.feedback(`The chain needs a word starting with “${this.chainLetter}”!`, 'bad');
      view.shakeTray();
      this.sound.buzz();
      return;
    }
    if (!isWord(word)) {
      view.feedback(`“${word}” is not in the wordbook.`, 'bad');
      view.shakeTray();
      this.sound.buzz();
      return;
    }
    if (this.log.some((e) => e.word === word)) {
      view.feedback(`“${word}” is already in your chain — find a fresh one!`, 'bad');
      view.shakeTray();
      this.sound.buzz();
      return;
    }
    const chainLength = this.chain + 1;
    const usedRune = this.runeUsed();
    const runeLetter = usedRune ? this.rack.tiles[this.rack.runeIndex] : null;
    const { base, mult, tier, total } = scoreWord(word, chainLength, runeLetter);
    this.score += total;
    this.chain = chainLength;
    this.longestChain = Math.max(this.longestChain, this.chain);
    this.chainLetter = word[word.length - 1];
    this.log.push({ word, points: total });
    const used = [...this.picked];
    this.picked = [];
    this.rack.refill(used, this.chainLetter);
    let msg = mult > 1
      ? `“${word}” +${total} (${base} base ×${mult} ${tier}) — next word starts with “${this.chainLetter}”!`
      : `“${word}” +${total} — next word starts with “${this.chainLetter}”!`;
    // Quests: the active one pays out the moment its condition is met.
    const quest = this.quests[this.questIndex];
    if (quest && quest.test(word, { chain: this.chain, wordsPlayed: this.log.length, runeUsed: usedRune })) {
      this.score += quest.bonus;
      this.questsDone += 1;
      this.questIndex += 1;
      msg += ` ★ Quest done: ${quest.text} (+${quest.bonus})!`;
      this.sound.quest();
    } else {
      this.sound.chime(this.chain);
    }
    view.feedback(msg, 'good');
    this.refresh();
  }

  start() {
    this.reset();
    this.sound.unlock();
    view.showScreen('play');
    this.refresh();
    view.feedback('Spell your first word!', '');
    this.timer = setInterval(() => this.tick(), 1000);
  }

  /** Screenshot staging: freeze the clock so the shot never races the timer. */
  stopTimerForShot() {
    clearInterval(this.timer);
    this.timer = null;
  }

  /** Screenshot staging: put the Rune on the tile holding `letter`. */
  markRuneForShot(letter) {
    const idx = this.rack.tiles.findIndex((t) => t === letter);
    if (idx >= 0) this.rack.runeIndex = idx;
  }

  /** Screenshot staging: pick up `word` in the tray (swapping rack tiles
   *  in as needed) without submitting it, so the shot shows the live preview. */
  stageWordForShot(word) {
    if (this.over) return;
    this.picked = [];
    for (const ch of word) {
      let idx = this.rack.tiles.findIndex((t, i) => t === ch && !this.picked.includes(i));
      if (idx < 0) {
        idx = this.rack.tiles.findIndex((t, i) => !this.picked.includes(i));
        this.rack.tiles[idx] = ch;
      }
      this.picked.push(idx);
    }
    this.refresh();
  }

  /** Screenshot staging: force-play `word`, swapping rack tiles in as needed. */
  playWordForShot(word) {
    if (this.over) return;
    this.picked = [];
    for (const ch of word) {
      let idx = this.rack.tiles.findIndex((t, i) => t === ch && !this.picked.includes(i));
      if (idx < 0) {
        idx = this.rack.tiles.findIndex((t, i) => !this.picked.includes(i));
        this.rack.tiles[idx] = ch;
      }
      this.picked.push(idx);
    }
    this.submit();
  }

  tick() {
    if (this.over) return;
    this.timeLeft -= 1;
    if (this.timeLeft <= 10 && this.timeLeft > 0) this.sound.tick();
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.end();
      return;
    }
    view.renderHud(this);
  }

  end() {
    this.over = true;
    clearInterval(this.timer);
    this.sound.over();
    view.renderEnd(this);
    view.showScreen('end');
  }

  refresh() {
    view.renderRack(this.rack.tiles, new Set(this.picked), this.chainLetter, this.rack.runeIndex);
    view.renderTray(this.currentWord());
    view.renderPreview(this.previewCurrent());
    view.renderHud(this);
    view.renderChain(this);
    view.renderQuest(this);
    view.renderLog(this);
  }
}
