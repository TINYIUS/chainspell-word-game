// Chainspell — quests: three per-game objectives, drawn from a pool, each
// paying bonus points the moment it is done. A quest is a second goal beside
// the score target, so every game asks for something a little different.
import { randInt } from './random.js';

/**
 * Each quest's `test` gets the word just played and a snapshot of the game
 * after it landed: { chain, wordsPlayed, runeUsed }.
 */
export const QUEST_POOL = [
  { id: 'long', text: 'Spell a 6+ letter word', bonus: 25, test: (word) => word.length >= 6 },
  { id: 'chain4', text: 'Reach chain ×4', bonus: 20, test: (_word, s) => s.chain >= 4 },
  { id: 'rare', text: 'Play a word with J, Q, X or Z', bonus: 20, test: (word) => /[JQXZ]/.test(word) },
  { id: 'rune', text: 'Play a word using the ★ Rune tile', bonus: 15, test: (_word, s) => s.runeUsed },
  { id: 'echo', text: 'Spell a word ending in a vowel', bonus: 15, test: (word) => /[AEIOU]$/.test(word) },
  { id: 'five', text: 'Spell 5 words', bonus: 20, test: (_word, s) => s.wordsPlayed >= 5 },
];

/** Draw 3 different quests, in a shuffled order, for one game. */
export function drawQuests(rng) {
  const pool = [...QUEST_POOL];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = randInt(rng, i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3);
}
