// render.js — Chainspell v3 DOM rendering: stats, chain strip, rack,
// combo meter, word bar, log and overlays. Reads game state, writes DOM.
'use strict';

import { letterValue } from './words.js';
import { comboMultiplier, scoreWord } from './scoring.js';
import { currentWord } from './game.js';

const $ = (id) => document.getElementById(id);

function fmtTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** Render the whole board from the current state. Cheap enough to run often. */
export function render(state) {
  renderStats(state);
  renderFever(state);
  renderChain(state);
  renderCombo(state);
  renderWordBar(state);
  renderRack(state);
  renderLog(state);
  renderOverlays(state);
  renderMessage(state);
}

function renderStats(state) {
  $('score').textContent = state.score;
  $('best').textContent = state.best;
  $('level').textContent = state.level;
  $('time').textContent = fmtTime(state.timeLeft);
  const fill = $('timefill');
  fill.style.width = `${Math.max(0, (state.timeLeft / 120) * 100)}%`;
  fill.classList.toggle('low', state.timeLeft <= 15);
  $('hintCount').textContent = `${state.hintsLeft} left`;
  $('hintBtn').disabled = state.phase !== 'playing' || state.hintsLeft <= 0;
  $('submitBtn').disabled = state.phase !== 'playing';
  $('clearBtn').disabled = state.phase !== 'playing';
  $('shuffleBtn').disabled = state.phase !== 'playing';
}

function renderFever(state) {
  const banner = $('feverBanner');
  const on = state.phase === 'playing' && state.feverLeft > 0;
  banner.classList.toggle('hidden', !on);
  document.body.classList.toggle('fever', on);
  if (on) $('feverLeft').textContent = state.feverLeft;
}

function renderChain(state) {
  const strip = $('chainStrip');
  strip.innerHTML = '';
  if (state.chain.length === 0) {
    const span = document.createElement('span');
    span.className = 'chain-empty';
    span.textContent = 'Play your first word to start the chain.';
    strip.appendChild(span);
  } else {
    const tail = state.chain.slice(-6);
    tail.forEach((word, i) => {
      if (i > 0) {
        const arrow = document.createElement('span');
        arrow.className = 'chain-arrow';
        arrow.textContent = '→';
        strip.appendChild(arrow);
      }
      const chip = document.createElement('span');
      chip.className = 'chain-word' + (i === tail.length - 1 ? ' latest' : '');
      chip.textContent = word.toUpperCase();
      strip.appendChild(chip);
    });
    if (state.chain.length > 6) {
      const more = document.createElement('span');
      more.className = 'chain-more';
      more.textContent = `+${state.chain.length - 6} more`;
      strip.appendChild(more);
    }
  }
  $('chainLetter').textContent = state.chainLetter || '?';
  $('chainHint').textContent = state.chainLetter
    ? `your next word must begin with ${state.chainLetter}`
    : 'any letter — open the chain!';

  const quest = $('quest');
  if (state.phase === 'playing' && state.quest) {
    quest.classList.remove('hidden');
    $('questWord').textContent = state.quest.toUpperCase();
  } else {
    quest.classList.add('hidden');
  }
}

function renderCombo(state) {
  const flames = $('comboFlames');
  flames.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const f = document.createElement('span');
    f.className = 'flame' + (i < Math.min(state.combo, 5) ? ' lit' : '');
    f.setAttribute('aria-hidden', 'true');
    flames.appendChild(f);
  }
  const mult = comboMultiplier(Math.max(1, state.combo)) * (state.feverLeft > 0 ? 2 : 1);
  $('comboValue').textContent = `x${mult.toFixed(2).replace(/\.?0+$/, '')}`;
  $('comboNote').textContent = state.combo >= 5
    ? `${state.combo} in a row — keep it burning!`
    : state.combo > 0
      ? `${5 - state.combo} more to FEVER`
      : '5 in a row ignites FEVER (2x points)';
}

function renderWordBar(state) {
  const bar = $('wordBar');
  const word = currentWord(state);
  const text = $('wordText');
  const score = $('wordScore');
  text.innerHTML = '';
  if (word.length === 0) {
    text.textContent = 'Type or tap letters…';
    score.textContent = '';
    bar.classList.remove('ready');
    return;
  }
  state.picked.forEach((id) => {
    const tile = state.rack.find((t) => t.id === id);
    if (!tile) return;
    const span = document.createElement('span');
    span.className = 'word-letter' + (tile.star ? ' star' : '');
    span.textContent = tile.letter;
    const pip = document.createElement('sup');
    pip.textContent = letterValue(tile.letter) * (tile.star ? 2 : 1);
    span.appendChild(pip);
    text.appendChild(span);
  });
  const usedTiles = state.picked
    .map((id) => state.rack.find((t) => t.id === id))
    .filter(Boolean);
  const preview = scoreWord(word.toLowerCase(), usedTiles, state.combo + 1, state.chain.length + 1, state.feverLeft > 0);
  score.textContent = word.length >= 3 ? `worth ~${preview.total} pts` : '';
  bar.classList.toggle('ready', word.length >= 3);
}

function renderRack(state) {
  const rack = $('rack');
  rack.innerHTML = '';
  state.rack.forEach((tile) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tile' + (tile.star ? ' star' : '') + (state.picked.includes(tile.id) ? ' picked' : '');
    btn.dataset.tileId = tile.id;
    btn.disabled = state.phase !== 'playing';
    const letter = document.createElement('span');
    letter.className = 'tile-letter';
    letter.textContent = tile.letter;
    const value = document.createElement('span');
    value.className = 'tile-value';
    value.textContent = letterValue(tile.letter) * (tile.star ? 2 : 1);
    btn.appendChild(letter);
    btn.appendChild(value);
    if (tile.star) {
      const star = document.createElement('span');
      star.className = 'tile-star';
      star.textContent = '★';
      btn.appendChild(star);
    }
    rack.appendChild(btn);
  });
}

function renderLog(state) {
  const log = $('wordLog');
  log.innerHTML = '';
  $('logEmpty').style.display = state.chain.length === 0 ? '' : 'none';
  [...state.chain].reverse().forEach((word, i) => {
    const li = document.createElement('li');
    li.className = 'log-item';
    const n = document.createElement('span');
    n.className = 'log-num';
    n.textContent = state.chain.length - i;
    const w = document.createElement('span');
    w.className = 'log-word';
    w.textContent = word.toUpperCase();
    const link = document.createElement('span');
    link.className = 'log-link';
    link.textContent = i === 0 ? '— chain head' : `← ${word[0].toUpperCase()}`;
    li.append(n, w, link);
    log.appendChild(li);
  });
}

function renderOverlays(state) {
  $('menuOverlay').classList.toggle('hidden', state.phase !== 'menu');
  $('endOverlay').classList.toggle('hidden', state.phase !== 'over');
  if (state.phase === 'over') {
    $('endRank').textContent = state.rank || 'Chain Master';
    $('endScore').textContent = state.score;
    $('newBest').classList.toggle('hidden', !state.newBest);
    $('endWords').textContent = state.wordsPlayed;
    $('endBestCombo').textContent = state.bestCombo;
    $('endLongest').textContent = state.longestWord ? state.longestWord.toUpperCase() : '—';
    $('endBest').textContent = state.best;
  }
}

function renderMessage(state) {
  const el = $('message');
  if (!state.message) {
    el.textContent = '';
    el.className = 'message';
    return;
  }
  el.textContent = state.message.text;
  el.className = `message ${state.message.kind}`;
}

/** Floating "+N" popup over the word bar after a scored word. */
export function showScorePopup(state) {
  const layer = $('popupLayer');
  layer.innerHTML = '';
  if (!state.lastScore) return;
  const pop = document.createElement('div');
  pop.className = 'score-popup' + (state.lastScore.questDone ? ' quest-pop' : '');
  pop.textContent = `+${state.lastScore.total}`;
  layer.appendChild(pop);
  setTimeout(() => pop.remove(), 1400);
}

/** Shake the board to mark a rejected word. */
export function shakeBoard() {
  const board = $('board');
  board.classList.remove('shake');
  void board.offsetWidth; // restart the animation
  board.classList.add('shake');
}

/** Brief golden flash on the score when it jumps. */
export function flashScore() {
  const el = $('score');
  el.classList.remove('flash');
  void el.offsetWidth;
  el.classList.add('flash');
}
