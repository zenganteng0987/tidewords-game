// board.js — the one job: build a letter board and answer questions about it.
// A round plants a few real words on the board (so every round always has words
// to find), then fills the rest with weighted random letters. It also owns
// adjacency: two tiles touch when they are neighbours in any of 8 directions.
import { wordsOfLength } from './dictionary.js';

export const BOARD_SIZE = 6;

// English letter frequency, for the filler letters.
const LETTER_BAG =
  'eeeeeeeeeeeeaaaaaaaaaaiiiiiiiiioooooooonnnnnnrrrrrrttttttllllssssuuuuddddggggbbccmmppffhhvvwwyykjxqz';

function randomLetter() {
  return LETTER_BAG[Math.floor(Math.random() * LETTER_BAG.length)];
}

function neighbours(r, c, size) {
  const out = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size) out.push([nr, nc]);
    }
  }
  return out;
}

export function touches(a, b) {
  return Math.abs(a[0] - b[0]) <= 1 && Math.abs(a[1] - b[1]) <= 1 && !(a[0] === b[0] && a[1] === b[1]);
}

/** Walk a word onto empty cells, one adjacent step per letter. Null when it won't fit. */
function plantWord(grid, word) {
  const size = grid.length;
  for (let attempt = 0; attempt < 60; attempt++) {
    const startR = Math.floor(Math.random() * size);
    const startC = Math.floor(Math.random() * size);
    if (grid[startR][startC] !== null) continue;
    const path = [[startR, startC]];
    let ok = true;
    for (let i = 1; i < word.length; i++) {
      const [r, c] = path[path.length - 1];
      const open = neighbours(r, c, size).filter(
        ([nr, nc]) => grid[nr][nc] === null && !path.some(([pr, pc]) => pr === nr && pc === nc),
      );
      if (open.length === 0) {
        ok = false;
        break;
      }
      path.push(open[Math.floor(Math.random() * open.length)]);
    }
    if (!ok) continue;
    path.forEach(([r, c], i) => {
      grid[r][c] = word[i];
    });
    return path;
  }
  return null;
}

/**
 * A fresh 6x6 board: 4 real words planted (two of 4 letters, one of 5, one of 6
 * when the list has them), the rest weighted random letters. Returns the grid
 * (letters, null never survives: every cell is filled) and the planted words.
 */
export function buildBoard() {
  const size = BOARD_SIZE;
  const grid = Array.from({ length: size }, () => Array(size).fill(null));
  const planted = [];
  const picks = [4, 4, 5, 6];
  for (const len of picks) {
    const pool = wordsOfLength(len);
    if (pool.length === 0) continue;
    const word = pool[Math.floor(Math.random() * pool.length)];
    const path = plantWord(grid, word);
    if (path) planted.push({ word, path });
  }
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === null) grid[r][c] = randomLetter();
    }
  }
  return { grid, planted };
}

/** The letter at a cell, or null when the cell is sunk. */
export function letterAt(grid, r, c) {
  if (r < 0 || c < 0 || r >= grid.length || c >= grid.length) return null;
  return grid[r][c];
}
