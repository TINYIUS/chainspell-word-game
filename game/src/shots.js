// shots.js — scripted demo states for screenshots (?shot=...).
// These only rearrange the same live game state a player could reach:
// a menu, a mid-chain round, a fever round and a finished round.
// They never change the rules, and the game plays normally without them.
'use strict';

import { startGame, pickTile, submitWord } from './game.js';
import { dealRack, buildRack, RACK_SIZE } from './rack.js';
import { COMBO_FEVER_AT } from './scoring.js';

/**
 * Pick tiles spelling `word` from the rack, in order.
 * Returns true when every letter was found on an unpicked tile.
 */
function pickWord(state, word) {
  for (const ch of word.toUpperCase()) {
    const tile = state.rack.find((t) => t.letter === ch && !state.picked.includes(t.id));
    if (!tile) return false;
    pickTile(state, tile.id);
  }
  return true;
}

/**
 * Stage a rack that contains the letters of `word` (plus random filler),
 * so the demo can pick and play that word. The rack is one a real deal
 * could produce: the word's letters plus filler from a fresh deal.
 */
function rackWith(state, word) {
  const dealt = dealRack(state.chainLetter);
  const filler = dealt.map((t) => t.letter);
  const need = word.toUpperCase().split('');
  for (const ch of need) {
    const i = filler.indexOf(ch);
    if (i >= 0) filler.splice(i, 1);
  }
  const letters = [...need, ...filler.slice(0, RACK_SIZE - need.length)];
  state.rack = buildRack(letters);
  return true;
}

export function applyShot(shot, state, hooks) {
  const { startClock, render } = hooks;
  if (shot === 'howto') {
    // Menu overlay as-is: the how-to-play screen.
    render(state);
    return;
  }
  if (shot === 'play' || shot === 'fever' || shot === 'end') {
    startGame(state);
    // A lively mid-game scene: a chain of words already played.
    const script = ['cat', 'tiger', 'river', 'road'];
    for (const word of script) {
      if (!rackWith(state, word)) break;
      if (!pickWord(state, word)) break;
      submitWord(state);
    }
    if (shot === 'play') {
      // Leave a word half-built on the rack for the "in progress" shot.
      rackWith(state, 'star');
      pickWord(state, 'sta');
      state.timeLeft = 87;
    }
    if (shot === 'fever') {
      // Show fever burning: combo at the threshold, clock frozen mid-round.
      state.combo = COMBO_FEVER_AT;
      state.feverLeft = 9;
      state.timeLeft = 64;
      rackWith(state, 'dance');
      pickWord(state, 'dan');
    }
    if (shot === 'end') {
      state.score = 212;
      state.wordsPlayed = state.chain.length;
      state.bestCombo = 6;
      state.longestWord = state.chain.reduce((a, b) => (b.length > a.length ? b : a), '');
      state.timeLeft = 0;
      state.phase = 'over';
      state.rank = 'Chain Champion';
      state.newBest = true;
      if (state.score > state.best) state.best = state.score;
      render(state);
      return;
    }
    startClock();
    render(state);
    return;
  }
  render(state);
}
