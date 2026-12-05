// game.js — Chainspell v3 state machine: start, submit, combo, fever,
// quest, hints, shuffle, timer, levels and game over. Pure game logic;
// rendering lives in render.js.
'use strict';

import { isWord, playableWords, pickQuestWord } from './words.js';
import { dealRack, refillRack, shuffleRack } from './rack.js';
import {
  scoreWord, levelFor, rankTitle, COMBO_FEVER_AT, FEVER_SECONDS,
  LEVEL_TIME_BONUS, QUEST_BONUS, HINT_COST,
} from './scoring.js';
import { sfx } from './audio.js';

export const GAME_SECONDS = 120;
export const BEST_KEY = 'chainspell-v3-best';

export function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  } catch {
    return 0;
  }
}

export function saveBest(score) {
  try {
    localStorage.setItem(BEST_KEY, String(score));
  } catch {
    // Storage unavailable (private mode): best score just isn't kept.
  }
}

/** A fresh game state, before the first word. */
export function newGame() {
  return {
    phase: 'menu', // menu | playing | over
    score: 0,
    best: loadBest(),
    combo: 0,
    bestCombo: 0,
    chain: [], // played words, in order
    chainLetter: null, // next word must start with this (null = any)
    rack: dealRack(null),
    picked: [], // tile ids forming the current word, in order
    quest: null, // current quest word, or null
    hintsLeft: 3,
    hintWord: null, // word the hint revealed
    timeLeft: GAME_SECONDS,
    feverLeft: 0, // seconds of fever remaining
    level: 1,
    wordsPlayed: 0,
    longestWord: '',
    message: null, // { kind: 'good'|'bad'|'info', text }
    lastScore: null, // last scoring breakdown, for the popup
    leveledUpAt: 0,
  };
}

function refreshQuest(state) {
  const letters = state.rack.map((t) => t.letter);
  state.quest = pickQuestWord(state.chainLetter, letters);
}

/** Start a round: fresh rack, quest, timer and combo. */
export function startGame(state) {
  const fresh = newGame();
  Object.assign(state, fresh, { phase: 'playing' });
  refreshQuest(state);
}

/** The current word, spelled from the picked tiles. */
export function currentWord(state) {
  return state.picked
    .map((id) => state.rack.find((t) => t.id === id))
    .filter(Boolean)
    .map((t) => t.letter)
    .join('');
}

/** Add a tile to the current word (click or key). */
export function pickTile(state, tileId) {
  if (state.phase !== 'playing') return;
  if (state.picked.includes(tileId)) return;
  state.picked.push(tileId);
  state.message = null;
  sfx.pick();
}

/** Remove the last picked tile, or one specific tile. */
export function unpickTile(state, tileId = null) {
  if (state.phase !== 'playing') return;
  if (tileId === null) {
    state.picked.pop();
  } else {
    state.picked = state.picked.filter((id) => id !== tileId);
  }
  sfx.drop();
}

/** Clear the current word. */
export function clearWord(state) {
  if (state.phase !== 'playing') return;
  if (state.picked.length === 0) return;
  state.picked = [];
  sfx.drop();
}

/**
 * Submit the current word. Checks, in order: long enough, starts with the
 * chain letter, spelled from the rack, a real word. On success the word
 * joins the chain, the combo grows, tiles bloom back and the quest may
 * pay out. On failure the combo breaks and the word shakes.
 */
export function submitWord(state) {
  if (state.phase !== 'playing') return { ok: false, reason: 'not-playing' };
  const word = currentWord(state);
  if (word.length < 3) {
    return fail(state, 'Too short — words need 3+ letters.');
  }
  if (state.chainLetter && !word.startsWith(state.chainLetter)) {
    return fail(state, `Must start with ${state.chainLetter} — the chain letter!`);
  }
  const lower = word.toLowerCase();
  if (!isWord(lower)) {
    return fail(state, `"${word}" is not in the word list.`);
  }
  if (state.chain.some((w) => w === lower)) {
    return fail(state, `"${word}" was already played this round.`);
  }

  const usedTiles = state.picked
    .map((id) => state.rack.find((t) => t.id === id))
    .filter(Boolean);
  const feverOn = state.feverLeft > 0;
  const breakdown = scoreWord(lower, usedTiles, state.combo + 1, state.chain.length + 1, feverOn);
  let gained = breakdown.total;
  let questDone = false;
  if (state.quest && lower === state.quest) {
    gained += QUEST_BONUS;
    questDone = true;
  }

  state.score += gained;
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  state.chain.push(lower);
  state.chainLetter = lower[lower.length - 1].toUpperCase();
  state.wordsPlayed += 1;
  if (lower.length > state.longestWord.length) state.longestWord = lower;
  state.lastScore = { ...breakdown, total: gained, word: lower, questDone };
  state.picked = [];

  // Tiles bloom back; the chain letter always returns to the rack.
  const usedIds = usedTiles.map((t) => t.id);
  state.rack = refillRack(state.rack, usedIds, state.chainLetter);

  // Fever ignites at a 5-word combo.
  if (state.combo >= COMBO_FEVER_AT && state.feverLeft <= 0) {
    state.feverLeft = FEVER_SECONDS;
    sfx.fever();
  } else {
    sfx.valid(state.combo);
  }
  if (questDone) sfx.quest();

  // Level up: bonus time and a chime.
  const newLevel = levelFor(state.score);
  if (newLevel > state.level) {
    state.level = newLevel;
    state.timeLeft += LEVEL_TIME_BONUS;
    state.leveledUpAt = Date.now();
    sfx.levelUp();
  }

  refreshQuest(state);
  state.hintWord = null;
  state.message = {
    kind: 'good',
    text: questDone
      ? `QUEST! "${lower.toUpperCase()}" +${QUEST_BONUS} bonus!`
      : `+${gained} — "${lower.toUpperCase()}" joins the chain!`,
  };
  return { ok: true, gained, questDone, breakdown };
}

function fail(state, text) {
  state.combo = 0;
  state.picked = [];
  state.message = { kind: 'bad', text };
  sfx.invalid();
  return { ok: false, reason: text };
}

/** Shuffle the rack (free, unlimited). */
export function shuffle(state) {
  if (state.phase !== 'playing') return;
  state.rack = shuffleRack(state.rack);
  state.picked = [];
  sfx.shuffle();
}

/**
 * Hint: reveals a playable word (its first 3 letters) and costs points.
 * Three hints per round.
 */
export function useHint(state) {
  if (state.phase !== 'playing') return { ok: false, reason: 'not-playing' };
  if (state.hintsLeft <= 0) {
    state.message = { kind: 'bad', text: 'No hints left this round.' };
    return { ok: false, reason: 'no-hints' };
  }
  const letters = state.rack.map((t) => t.letter);
  const options = playableWords(state.chainLetter, letters);
  if (options.length === 0) {
    state.message = { kind: 'bad', text: 'No word found — try a shuffle!' };
    return { ok: false, reason: 'no-word' };
  }
  const word = options[0];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - HINT_COST);
  state.hintWord = word;
  state.message = {
    kind: 'info',
    text: `Hint (-${HINT_COST} pts): a word starts “${word.slice(0, 3).toUpperCase()}…”`,
  };
  sfx.hint();
  return { ok: true, word };
}

/** One second of clock: fever counts down, the timer runs out. */
export function tick(state) {
  if (state.phase !== 'playing') return;
  state.timeLeft -= 1;
  if (state.feverLeft > 0) state.feverLeft -= 1;
  if (state.timeLeft <= 5 && state.timeLeft > 0) sfx.tick();
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    endGame(state);
  }
}

/** End the round: record the best score and the final rank title. */
export function endGame(state) {
  state.phase = 'over';
  state.feverLeft = 0;
  state.picked = [];
  if (state.score > state.best) {
    state.best = state.score;
    saveBest(state.score);
    state.newBest = true;
  } else {
    state.newBest = false;
  }
  state.rank = rankTitle(state.score);
  sfx.gameOver();
}
