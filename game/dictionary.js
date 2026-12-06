// dictionary.js — the one job: answer "is this a word?" for Tidewords.
// Words live in words.js; this file only wraps the lookup and the length rule,
// so the game logic never touches the raw list.
import { WORDS } from './words.js';

export const MIN_WORD_LEN = 3;

export function isWord(text) {
  if (typeof text !== 'string') return false;
  const word = text.trim().toLowerCase();
  if (word.length < MIN_WORD_LEN) return false;
  if (/[^a-z]/.test(word)) return false;
  return WORDS.has(word);
}

/** All words of a given length, for planting on the board. */
export function wordsOfLength(len) {
  const out = [];
  for (const w of WORDS) if (w.length === len) out.push(w);
  return out;
}
