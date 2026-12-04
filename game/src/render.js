// Chainspell — all DOM rendering: rack tiles (with the ★ Rune), current
// word tray, live score preview, HUD, chain banner, quest bar, word log,
// and feedback messages.
import { LETTER_VALUES } from './config.js';
import { chainTier } from './scoring.js';

const $ = (id) => document.getElementById(id);

export function renderRack(tiles, usedIndexes, goldLetter, runeIndex) {
  const rack = $('rack');
  rack.innerHTML = '';
  tiles.forEach((letter, i) => {
    const tile = document.createElement('button');
    tile.className = 'tile'
      + (usedIndexes.has(i) ? ' used' : '')
      + (goldLetter === letter && !usedIndexes.has(i) ? ' gold' : '')
      + (i === runeIndex ? ' rune' : '');
    tile.textContent = letter;
    const val = document.createElement('span');
    val.className = 'val';
    // The Rune tile is worth double its letter value.
    val.textContent = i === runeIndex ? `${LETTER_VALUES[letter] || 1}×2` : (LETTER_VALUES[letter] || 1);
    tile.appendChild(val);
    if (i === runeIndex) {
      const star = document.createElement('span');
      star.className = 'rune-star';
      star.textContent = '★';
      tile.appendChild(star);
    }
    tile.dataset.index = i;
    tile.setAttribute('aria-label', `letter ${letter}${i === runeIndex ? ', rune tile' : ''}`);
    rack.appendChild(tile);
  });
}

export function renderTray(word) {
  const tray = $('tray');
  tray.innerHTML = '';
  const slots = Math.max(word.length, 3);
  for (let i = 0; i < slots; i += 1) {
    const slot = document.createElement('span');
    slot.className = 'slot' + (i < word.length ? ' filled' : '');
    slot.textContent = word[i] || '';
    tray.appendChild(slot);
  }
}

export function renderPreview(preview) {
  const el = $('preview');
  el.textContent = preview.text;
  el.className = `preview ${preview.kind || ''}`;
}

export function renderHud(state) {
  const mins = Math.floor(state.timeLeft / 60);
  const secs = state.timeLeft % 60;
  const timeEl = $('hud-time');
  timeEl.textContent = `${mins}:${String(secs).padStart(2, '0')}`;
  timeEl.classList.toggle('low', state.timeLeft <= 10);
  $('hud-score').textContent = state.score;
  $('hud-chain').textContent = `×${Math.max(1, state.chain)}`;
  const tier = chainTier(Math.max(1, state.chain));
  $('hud-tier').textContent = state.chain === 0 ? '—' : `×${tier.mult} ${tier.name}`;
  $('hud-words').textContent = state.log.length;
  $('target-fill').style.width = `${Math.min(100, (state.score / state.target) * 100)}%`;
  $('hint-count').textContent = state.hintsLeft;
  $('btn-hint').disabled = state.hintsLeft <= 0;
}

export function renderChain(state) {
  const prompt = $('chain-prompt');
  const letter = $('chain-letter');
  if (state.chain === 0) {
    prompt.textContent = 'First word: any word, 3+ letters.';
    letter.classList.add('hidden');
  } else {
    prompt.textContent = `Chain ×${state.chain} — next word must start with`;
    letter.textContent = state.chainLetter;
    letter.classList.remove('hidden');
  }
}

export function renderQuest(state) {
  const label = $('quest-label');
  const text = $('quest-text');
  const bonus = $('quest-bonus');
  const quest = state.quests[state.questIndex];
  if (!quest) {
    label.textContent = 'QUESTS 3/3 ★';
    text.textContent = 'All quests complete — every bonus claimed!';
    bonus.textContent = '';
    return;
  }
  label.textContent = `QUEST ${state.questIndex + 1}/3`;
  text.textContent = quest.text;
  bonus.textContent = `+${quest.bonus} pts`;
}

export function renderLog(state) {
  const log = $('word-log');
  log.innerHTML = '';
  if (state.log.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No words yet — start the chain!';
    log.appendChild(li);
    $('best-word').textContent = '—';
    return;
  }
  for (const entry of state.log.slice(-8).reverse()) {
    const li = document.createElement('li');
    li.textContent = entry.word;
    const pts = document.createElement('span');
    pts.className = 'pts';
    pts.textContent = `+${entry.points}`;
    li.appendChild(pts);
    log.appendChild(li);
  }
  const best = state.log.reduce((a, b) => (b.points > a.points ? b : a));
  $('best-word').textContent = `${best.word} · +${best.points}`;
}

export function feedback(message, kind) {
  const el = $('feedback');
  el.textContent = message;
  el.className = `feedback ${kind || ''}`;
}

export function shakeTray() {
  const tray = $('tray');
  tray.classList.remove('shake');
  void tray.offsetWidth;
  tray.classList.add('shake');
}

export function showScreen(name) {
  for (const s of ['howto', 'play', 'end']) {
    $(`screen-${s}`).classList.toggle('hidden', s !== name);
  }
}

export function renderEnd(state) {
  $('end-title').textContent = state.score >= state.target ? 'Chain Master!' : "Time's up!";
  const grade = state.score >= state.target ? '★ CHAIN MASTER ★'
    : state.score >= 100 ? 'A — Sharp weaver'
    : state.score >= 60 ? 'B — Steady spinner'
    : state.score >= 30 ? 'C — Warming up'
    : 'D — The chain awaits…';
  $('end-grade').textContent = grade;
  $('end-score').textContent = state.score;
  $('end-words').textContent = state.log.length;
  $('end-chain').textContent = state.longestChain;
  $('end-quests').textContent = `${state.questsDone}/3`;
  const best = state.log.length
    ? state.log.reduce((a, b) => (b.points > a.points ? b : a))
    : null;
  $('end-best').textContent = best ? `${best.word} (+${best.points})` : '—';
  const log = $('end-log');
  log.innerHTML = '';
  for (const entry of state.log.slice().reverse()) {
    const li = document.createElement('li');
    li.textContent = entry.word;
    const pts = document.createElement('span');
    pts.className = 'pts';
    pts.textContent = `+${entry.points}`;
    li.appendChild(pts);
    log.appendChild(li);
  }
}
