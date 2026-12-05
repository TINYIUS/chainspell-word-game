// main.js — Chainspell v3 bootstrap: state, input wiring, clock loop,
// and the ?shot= demo states used for screenshots.
'use strict';

import {
  newGame, startGame, pickTile, unpickTile, clearWord, submitWord,
  shuffle, useHint, tick,
} from './game.js';
import { render, showScorePopup, shakeBoard, flashScore } from './render.js';
import { setMuted, isMuted } from './audio.js';
import { applyShot } from './shots.js';

const state = newGame();
let clockId = null;

function startClock() {
  stopClock();
  clockId = setInterval(() => {
    tick(state);
    render(state);
    if (state.phase === 'over') stopClock();
  }, 1000);
}

function stopClock() {
  if (clockId !== null) {
    clearInterval(clockId);
    clockId = null;
  }
}

function playAgain() {
  startGame(state);
  startClock();
  render(state);
}

function onSubmit() {
  const before = state.score;
  const result = submitWord(state);
  if (result.ok) {
    showScorePopup(state);
    if (state.score !== before) flashScore();
  } else {
    shakeBoard();
  }
  render(state);
}

function onTileClick(event) {
  const btn = event.target.closest('.tile');
  if (!btn) return;
  const id = Number(btn.dataset.tileId);
  if (state.picked.includes(id)) {
    unpickTile(state, id);
  } else {
    pickTile(state, id);
  }
  render(state);
}

function onKeyDown(event) {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key;
  if (state.phase === 'menu' && (key === 'Enter' || key === ' ')) {
    event.preventDefault();
    playAgain();
    return;
  }
  if (state.phase === 'over' && key === 'Enter') {
    event.preventDefault();
    playAgain();
    return;
  }
  if (state.phase !== 'playing') return;
  if (/^[a-zA-Z]$/.test(key)) {
    const letter = key.toUpperCase();
    const tile = state.rack.find((t) => t.letter === letter && !state.picked.includes(t.id));
    if (tile) {
      pickTile(state, tile.id);
      render(state);
    }
    return;
  }
  switch (key) {
    case 'Enter':
      event.preventDefault();
      onSubmit();
      break;
    case 'Backspace':
      event.preventDefault();
      unpickTile(state);
      render(state);
      break;
    case 'Escape':
      clearWord(state);
      render(state);
      break;
    case 's':
    case 'S':
      shuffle(state);
      render(state);
      break;
    case 'h':
    case 'H':
      useHint(state);
      render(state);
      break;
    case 'm':
    case 'M':
      toggleSound();
      break;
    default:
      break;
  }
}

function toggleSound() {
  setMuted(!isMuted());
  document.getElementById('soundBtn').classList.toggle('muted', isMuted());
  document.getElementById('soundBtn').title = isMuted() ? 'Sound off — press M to turn on' : 'Sound on/off (M)';
}

function wire() {
  document.getElementById('rack').addEventListener('click', onTileClick);
  document.getElementById('submitBtn').addEventListener('click', onSubmit);
  document.getElementById('clearBtn').addEventListener('click', () => {
    clearWord(state);
    render(state);
  });
  document.getElementById('shuffleBtn').addEventListener('click', () => {
    shuffle(state);
    render(state);
  });
  document.getElementById('hintBtn').addEventListener('click', () => {
    useHint(state);
    render(state);
  });
  document.getElementById('startBtn').addEventListener('click', playAgain);
  document.getElementById('againBtn').addEventListener('click', playAgain);
  document.getElementById('soundBtn').addEventListener('click', toggleSound);
  document.addEventListener('keydown', onKeyDown);
}

// Exposed for local testing and screenshot tooling only.
window.__chainspell = { state, playAgain, submitWord, startGame };

wire();
render(state);

// ?shot=howto|play|fever|end — scripted demo states for screenshots.
const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  applyShot(shot, state, { startClock, render });
}
