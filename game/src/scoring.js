// Chainspell — scoring: letter values, a length multiplier, a chain
// multiplier that grows in tiers with every unbroken link, and the Rune
// tile, whose letter is worth double.
import { LETTER_VALUES } from './config.js';

/** Chain tiers: the longer the unbroken chain, the bigger the multiplier. */
export function chainTier(chainLength) {
  if (chainLength >= 8) return { mult: 4, name: 'Inferno' };
  if (chainLength >= 5) return { mult: 3, name: 'Blazing' };
  if (chainLength >= 3) return { mult: 2, name: 'Kindled' };
  return { mult: 1, name: 'Sparking' };
}

/** Base points of a word: sum of letter values × length multiplier. */
export function basePoints(word, runeLetter = null) {
  let sum = 0;
  let runeDoubled = false;
  for (const ch of word) {
    let value = LETTER_VALUES[ch] || 1;
    // The Rune tile doubles its letter, once per word.
    if (runeLetter && ch === runeLetter && !runeDoubled) {
      value *= 2;
      runeDoubled = true;
    }
    sum += value;
  }
  const mult = word.length <= 3 ? 1 : word.length === 4 ? 1.5 : 2;
  return Math.round(sum * mult);
}

/**
 * Full points for playing `word` as the `chainLength`-th word in a row.
 * `runeLetter` is the letter on the Rune tile, when the word uses it.
 */
export function scoreWord(word, chainLength, runeLetter = null) {
  const base = basePoints(word, runeLetter);
  const { mult, name } = chainTier(chainLength);
  return { base, mult, tier: name, bonus: base * (mult - 1), total: base * mult };
}
