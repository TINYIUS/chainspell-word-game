// Chainspell — scoring: letter values, a length multiplier, and a chain
// bonus that grows with every linked word.
import { LETTER_VALUES } from './config.js';

/** Base points of a word: sum of letter values × length multiplier. */
export function basePoints(word) {
  let sum = 0;
  for (const ch of word) sum += LETTER_VALUES[ch] || 1;
  const mult = word.length <= 3 ? 1 : word.length === 4 ? 1.5 : 2;
  return Math.round(sum * mult);
}

/** Chain bonus: +10 per link already in the chain. */
export function chainBonus(chainLength) {
  return 10 * Math.max(0, chainLength - 1);
}

/** Full points for playing `word` as the `chainLength`-th word in a row. */
export function scoreWord(word, chainLength) {
  const base = basePoints(word);
  const bonus = chainBonus(chainLength);
  return { base, bonus, total: base + bonus };
}
