// LETTERLOOM — a tiny seeded random generator, so a screenshot seed always
// deals the same board and the same game plays the same way twice.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one entry from a [[value, weight], ...] table with the given rng. */
export function pickWeighted(rng, table) {
  let total = 0;
  for (let i = 0; i < table.length; i += 1) total += table[i][1];
  let roll = rng() * total;
  for (let i = 0; i < table.length; i += 1) {
    roll -= table[i][1];
    if (roll <= 0) return table[i][0];
  }
  return table[table.length - 1][0];
}

/** Integer in [0, n). */
export function randInt(rng, n) {
  return Math.floor(rng() * n);
}
