// scoring.js — Chainspell v3 points: letter values, chain bonus,
// combo multiplier, fever doubling, length bonus and levels.
'use strict';

import { letterValue } from './words.js';

export const COMBO_FEVER_AT = 5; // combo hits 5 -> fever starts
export const FEVER_SECONDS = 12; // fever lasts this long
export const LEVEL_EVERY = 150; // points per level
export const LEVEL_TIME_BONUS = 8; // seconds added on level up
export const QUEST_BONUS = 60; // points for spelling the quest word
export const HINT_COST = 10; // points a hint costs

/** Combo multiplier: x1.0, x1.25, x1.5 ... capped at x3. */
export function comboMultiplier(combo) {
  return Math.min(3, 1 + 0.25 * Math.max(0, combo - 1));
}

/** Length bonus: long words pay extra. */
export function lengthBonus(word) {
  if (word.length >= 7) return 15;
  if (word.length >= 5) return 5;
  return 0;
}

/**
 * Score one played word.
 * base = sum of letter values (star tiles count double) + length bonus
 * total = base x combo multiplier x fever(2) + chain link bonus
 * Returns { total, base, letterSum, lengthBonus, chainBonus, multiplier, fever }.
 */
export function scoreWord(word, usedTiles, combo, chainLength, feverOn) {
  let letterSum = 0;
  for (const tile of usedTiles) {
    letterSum += letterValue(tile.letter) * (tile.star ? 2 : 1);
  }
  const lenBonus = lengthBonus(word);
  const base = letterSum + lenBonus;
  const multiplier = comboMultiplier(combo) * (feverOn ? 2 : 1);
  const chainBonus = 5 * Math.max(0, chainLength - 1);
  const total = Math.round(base * multiplier) + chainBonus;
  return {
    total,
    base,
    letterSum,
    lengthBonus: lenBonus,
    chainBonus,
    multiplier,
    fever: feverOn,
  };
}

/** Level from total score: level 1 at 0-149, level 2 at 150-299, ... */
export function levelFor(score) {
  return Math.floor(score / LEVEL_EVERY) + 1;
}

/** Rank title shown on the end screen, by final score. */
export function rankTitle(score) {
  if (score >= 400) return 'Chain Master';
  if (score >= 300) return 'Word Wizard';
  if (score >= 200) return 'Chain Champion';
  if (score >= 120) return 'Word Weaver';
  if (score >= 60) return 'Apprentice Speller';
  return 'Letter Learner';
}
