// rack.js — the letter rack: dealing tiles, star tiles, refills.
// One tile is one object { id, letter, star }. The rack always holds
// RACK_SIZE tiles and always offers at least one playable word.
'use strict';

import { playableWords } from './words.js';

export const RACK_SIZE = 9;

// Letter frequencies, roughly English text, so racks feel natural.
const BAG =
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQ' +
  'RRRRRRSSSSTTTTTTUUUUVVWWXYYZ';

let nextTileId = 1;

function drawLetter() {
  return BAG[Math.floor(Math.random() * BAG.length)];
}

function makeTile(letter, star = false) {
  return { id: nextTileId++, letter, star };
}

/**
 * Build a rack from an explicit letter list (9 letters). One random tile
 * becomes the star tile. Used by the screenshot demo states to stage a
 * rack a player could have been dealt.
 */
export function buildRack(letters) {
  const tiles = letters.map((letter) => makeTile(letter));
  const starAt = Math.floor(Math.random() * tiles.length);
  tiles[starAt].star = true;
  return tiles;
}

/**
 * Deal a fresh rack. `startLetter` is the letter the next word must begin
 * with (null before the first word). Retries until the rack offers at least
 * one playable word, so the player is never stuck on an empty board.
 * One random tile is a star tile: its letter is worth double.
 */
export function dealRack(startLetter) {
  for (let attempt = 0; attempt < 40; attempt++) {
    const letters = [];
    for (let i = 0; i < RACK_SIZE; i++) letters.push(drawLetter());
    if (playableWords(startLetter, letters).length > 0) {
      const tiles = letters.map((letter) => makeTile(letter));
      const starAt = Math.floor(Math.random() * tiles.length);
      tiles[starAt].star = true;
      return tiles;
    }
  }
  // Extremely unlikely fallback: force a playable word into the rack.
  const options = playableWords(startLetter, null);
  const word = options[0] || 'cat';
  const letters = word.toUpperCase().split('');
  while (letters.length < RACK_SIZE) letters.push(drawLetter());
  const tiles = letters.map((letter) => makeTile(letter));
  tiles[0].star = true;
  return tiles;
}

/**
 * After a word is played, its tiles bloom back as fresh letters: the used
 * tiles are replaced one by one, keeping the rack full. The chain letter
 * (the last letter of the played word) is guaranteed to return, so the
 * chain can always continue.
 */
export function refillRack(rack, usedIds, chainLetter) {
  const fresh = rack.map((tile) => {
    if (!usedIds.includes(tile.id)) return tile;
    return makeTile(drawLetter());
  });
  const letters = fresh.map((t) => t.letter);
  if (chainLetter && !letters.includes(chainLetter)) {
    const replaceAt = Math.floor(Math.random() * fresh.length);
    fresh[replaceAt] = makeTile(chainLetter, fresh[replaceAt].star);
  }
  return fresh;
}

/** Shuffle the rack order in place (new array, same tiles). */
export function shuffleRack(rack) {
  const tiles = [...rack];
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

/** The letters of the rack, as an array of single characters. */
export function rackLetters(rack) {
  return rack.map((t) => t.letter);
}
