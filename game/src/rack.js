// Chainspell — the letter rack: deal 8 tiles, refill played ones, and always
// bloom the chain letter back so the next word can start with it. One tile
// in the rack is the Rune: the ★ tile, worth double its letter.
import { LETTER_BAG, RACK_SIZE } from './config.js';
import { randInt } from './random.js';

export class Rack {
  constructor(rng) {
    this.rng = rng;
    this.tiles = [];
    this.runeIndex = -1;
  }

  deal() {
    this.tiles = [];
    for (let i = 0; i < RACK_SIZE; i += 1) this.tiles.push(this.drawLetter());
    this.placeRune();
    return this.tiles;
  }

  drawLetter() {
    return LETTER_BAG[randInt(this.rng, LETTER_BAG.length)];
  }

  /** Put the Rune on a random tile of the current rack. */
  placeRune() {
    this.runeIndex = this.tiles.length ? randInt(this.rng, this.tiles.length) : -1;
  }

  /** Replace the tiles at `usedIndexes`; one refill is forced to `chainLetter`. */
  refill(usedIndexes, chainLetter) {
    const used = new Set(usedIndexes);
    const fresh = [];
    this.tiles = this.tiles.map((t, i) => {
      if (!used.has(i)) return t;
      const letter = this.drawLetter();
      fresh.push(letter);
      return letter;
    });
    if (chainLetter && !this.tiles.includes(chainLetter)) {
      // Bloom the chain letter into the first refilled slot.
      const idx = this.tiles.findIndex((t, i) => used.has(i));
      if (idx >= 0) this.tiles[idx] = chainLetter;
    }
    this.placeRune();
    return this.tiles;
  }

  shuffle() {
    for (let i = this.tiles.length - 1; i > 0; i -= 1) {
      const j = randInt(this.rng, i + 1);
      [this.tiles[i], this.tiles[j]] = [this.tiles[j], this.tiles[i]];
      // The Rune moves with its tile.
      if (this.runeIndex === i) this.runeIndex = j;
      else if (this.runeIndex === j) this.runeIndex = i;
    }
    return this.tiles;
  }
}
