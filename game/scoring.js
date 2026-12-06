// scoring.js — the one job: turn a played word into points. Pure, testable.
// A word is worth 10 a letter. Letters standing on the edge about to sink are
// "saved from the tide" and pay 5 extra each — that is the game's core decision:
// use edge letters before they drown. Longer words pay a length bonus, because
// every word costs the same one edge of board, long or short. Later rounds
// multiply everything: the sea gets hungrier and the words get dearer.
export const ROUND_MULTIPLIER = [1, 1.5, 2];
export const BOARD_CLEARED_BONUS = 50;

export function lengthBonus(len) {
  if (len >= 6) return 30;
  if (len === 5) return 20;
  if (len === 4) return 10;
  return 0;
}

export function scoreWord(word, savedCount, round) {
  const base = 10 * word.length;
  const saved = 5 * savedCount;
  const bonus = lengthBonus(word.length);
  const mult = ROUND_MULTIPLIER[round - 1] ?? 1;
  const total = Math.round((base + saved + bonus) * mult);
  return { base, saved, bonus, mult, total };
}
