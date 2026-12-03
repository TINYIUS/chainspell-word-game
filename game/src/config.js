// Chainspell — game constants: timing, rack, scoring, targets.
export const RACK_SIZE = 8;
export const MIN_WORD = 3;
export const GAME_SECONDS = 120;
export const TARGET_SCORE = 150;
export const HINTS_PER_GAME = 3;

// Scrabble-style letter values.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
  L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4,
  W: 4, X: 8, Y: 4, Z: 10,
};

// Scrabble-style tile distribution, used to deal fresh letters.
export const LETTER_BAG =
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';
