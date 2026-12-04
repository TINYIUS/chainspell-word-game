// Chainspell — wiring: buttons, keyboard, rack clicks, screens, and a small
// window hook the screenshot driver uses to stage states.
import { Game } from './game.js';
import { findWords } from './words.js';
import { QUEST_POOL } from './quests.js';
import * as view from './render.js';

const params = new URLSearchParams(location.search);
const seed = params.has('seed') ? Number(params.get('seed')) : undefined;
const game = new Game(seed);

// Rack clicks (event delegation: tiles are re-rendered every refresh).
document.getElementById('rack').addEventListener('click', (e) => {
  const tile = e.target.closest('.tile');
  if (!tile || tile.classList.contains('used')) return;
  game.sound.unlock();
  game.pick(Number(tile.dataset.index));
});

document.getElementById('btn-start').addEventListener('click', () => game.start());
document.getElementById('btn-again').addEventListener('click', () => game.start());
document.getElementById('btn-submit').addEventListener('click', () => game.submit());
document.getElementById('btn-clear').addEventListener('click', () => game.clear());
document.getElementById('btn-shuffle').addEventListener('click', () => game.shuffle());
document.getElementById('btn-hint').addEventListener('click', () => game.hint());

document.addEventListener('keydown', (e) => {
  if (document.getElementById('screen-play').classList.contains('hidden')) {
    if (e.key === 'Enter' && !document.getElementById('screen-howto').classList.contains('hidden')) game.start();
    return;
  }
  if (e.key === 'Enter') game.submit();
  else if (e.key === 'Backspace') { e.preventDefault(); game.backspace(); }
  else if (e.key === 'Escape') game.clear();
  else if (e.key === 'h' || e.key === 'H') game.hint();
  else if (e.key === 's' || e.key === 'S') game.shuffle();
  else if (/^[a-zA-Z]$/.test(e.key)) game.typeLetter(e.key.toUpperCase());
});

// Screenshot hook: stage a state from the console / Playwright, e.g.
// __chainspell.demo('play') spells a word, __chainspell.demo('end') shows
// results. The demo fixes the quest order so the shots tell one story:
// Rune quest first, then the 6-letter quest, then chain ×4.
function demoQuests() {
  const byId = Object.fromEntries(QUEST_POOL.map((q) => [q.id, q]));
  game.quests = [byId.rune, byId.long, byId.chain4];
  game.questIndex = 0;
  game.questsDone = 0;
}

window.__chainspell = {
  game,
  demo(kind) {
    if (kind === 'play') {
      game.start();
      game.stopTimerForShot();
      demoQuests();
      const word = findWords(game.rack.tiles, null)[0] || 'CAT';
      for (const ch of word) game.typeLetter(ch);
      view.feedback('Spell your first word!', '');
    } else if (kind === 'chain') {
      game.start();
      game.stopTimerForShot();
      demoQuests();
      game.playWordForShot('CAT');
      game.playWordForShot('TIGER');
      game.markRuneForShot('R');
      game.stageWordForShot('RAIN');
    } else if (kind === 'end') {
      game.start();
      game.stopTimerForShot();
      demoQuests();
      game.playWordForShot('CAT');
      game.playWordForShot('TIGER');
      game.markRuneForShot('R');
      game.playWordForShot('RAIN');
      game.playWordForShot('NIGHT');
      game.playWordForShot('TEMPLE');
      game.end();
    }
    game.refresh();
  },
};
