// state.js — the one job: the game's state and its rules. No DOM here.
// Screens: 'howto' -> 'play' -> 'roundEnd' -> 'play' ... -> 'gameEnd'.
// A round ends when the tide has taken the last tile, or the player ends it.
// Playing a word costs one edge of board, unless a sandbag holds the tide.
import { buildBoard, touches } from './board.js';
import { isWord, MIN_WORD_LEN } from './dictionary.js';
import { nextEdge, sinkEdge, doomedCells, boardGone, tilesLeft, EDGE_LABEL } from './tide.js';
import { scoreWord, BOARD_CLEARED_BONUS } from './scoring.js';

export const TOTAL_ROUNDS = 3;

export function createGame() {
  return {
    screen: 'howto',
    round: 1,
    score: 0,
    roundScore: 0,
    grid: null,
    bounds: null,
    tideStep: 0,
    sandbags: 1,
    sandbagHeld: false,
    pick: [],
    played: [],
    playedWords: new Set(),
    feedback: '',
    feedbackKind: 'info',
    lastSunk: null,
    bestWord: null,
    rounds: [],
  };
}

export function startRound(game) {
  const { grid } = buildBoard();
  game.grid = grid;
  game.bounds = { top: 0, bottom: 5, left: 0, right: 5 };
  game.tideStep = 0;
  game.sandbags = 1;
  game.sandbagHeld = false;
  game.pick = [];
  game.played = [];
  game.playedWords = new Set();
  game.roundScore = 0;
  game.lastSunk = null;
  game.screen = 'play';
  game.feedback = `Round ${game.round} — the tide is coming. Spell a word to begin.`;
  game.feedbackKind = 'info';
  return game;
}

export function startGame(game) {
  game.round = 1;
  game.score = 0;
  game.bestWord = null;
  game.rounds = [];
  return startRound(game);
}

/** The edge the tide will take next, with its label and cells. */
export function tidePreview(game) {
  const edge = nextEdge(game.tideStep);
  return { edge, label: EDGE_LABEL[edge], cells: doomedCells(game.bounds, edge) };
}

/** Toggle one tile in the current pick. Returns a message when the pick is refused. */
export function pickTile(game, r, c) {
  const letter = game.grid[r][c];
  if (letter === null || letter === undefined) return 'That tile is under water.';
  const at = game.pick.findIndex(([pr, pc]) => pr === r && pc === c);
  if (at >= 0) {
    // Tapping the last picked tile undoes it; tapping an earlier one trims back to it.
    game.pick = game.pick.slice(0, at);
    return '';
  }
  if (game.pick.length > 0) {
    const last = game.pick[game.pick.length - 1];
    if (!touches(last, [r, c])) return 'Pick a letter touching the last one.';
  }
  game.pick.push([r, c]);
  return '';
}

export function pickedWord(game) {
  return game.pick.map(([r, c]) => game.grid[r][c]).join('');
}

function countSaved(game) {
  const { cells } = tidePreview(game);
  const doomed = new Set(cells.map(([r, c]) => `${r},${c}`));
  return game.pick.filter(([r, c]) => doomed.has(`${r},${c}`)).length;
}

/** Play the picked word. Returns { ok, message, kind }. */
export function submitWord(game) {
  const word = pickedWord(game);
  if (word.length < MIN_WORD_LEN) {
    game.feedback = `"${word.toUpperCase()}" is too short — words need ${MIN_WORD_LEN} letters.`;
    game.feedbackKind = 'bad';
    return { ok: false };
  }
  if (game.playedWords.has(word)) {
    game.feedback = `You already played ${word.toUpperCase()} this round.`;
    game.feedbackKind = 'bad';
    game.pick = [];
    return { ok: false };
  }
  if (!isWord(word)) {
    game.feedback = `"${word.toUpperCase()}" is not a word I know — try another.`;
    game.feedbackKind = 'bad';
    game.pick = [];
    return { ok: false };
  }
  const saved = countSaved(game);
  const points = scoreWord(word, saved, game.round);
  game.score += points.total;
  game.roundScore += points.total;
  game.played.push({ word, points: points.total, saved });
  game.playedWords.add(word);
  if (!game.bestWord || points.total > game.bestWord.points) {
    game.bestWord = { word, points: points.total };
  }
  game.pick = [];

  let tideNote;
  if (game.sandbagHeld) {
    game.sandbagHeld = false;
    tideNote = 'The sandbag held — the tide did not move.';
  } else {
    const edge = nextEdge(game.tideStep);
    const { bounds, taken } = sinkEdge(game.bounds, edge);
    game.bounds = bounds;
    game.tideStep += 1;
    for (const [r, c] of taken) game.grid[r][c] = null;
    game.lastSunk = { edge, count: taken.length };
    tideNote = `The tide took ${EDGE_LABEL[edge]} — ${taken.length} letters drowned.`;
  }
  const savedNote = saved > 0 ? ` ${saved} saved from the tide.` : '';
  game.feedback = `${word.toUpperCase()} +${points.total} (${word.length} letters.${savedNote}) ${tideNote}`;
  game.feedbackKind = 'good';

  if (boardGone(game.bounds)) {
    game.score += BOARD_CLEARED_BONUS;
    game.roundScore += BOARD_CLEARED_BONUS;
    game.feedback += ` Board cleared! +${BOARD_CLEARED_BONUS} bonus.`;
    endRound(game, 'cleared');
  }
  return { ok: true };
}

/** Hold the tide for the next word. One sandbag a round. */
export function useSandbag(game) {
  if (game.sandbags <= 0) {
    game.feedback = 'No sandbags left this round.';
    game.feedbackKind = 'bad';
    return false;
  }
  if (game.sandbagHeld) {
    game.feedback = 'The sandbag is already holding the tide.';
    game.feedbackKind = 'info';
    return false;
  }
  game.sandbags -= 1;
  game.sandbagHeld = true;
  game.feedback = 'Sandbag set — your next word will not move the tide.';
  game.feedbackKind = 'good';
  return true;
}

export function clearPick(game) {
  game.pick = [];
}

/** Close the round and record it. `why` is 'cleared' or 'ended'. */
export function endRound(game, why = 'ended') {
  game.rounds.push({
    round: game.round,
    score: game.roundScore,
    words: game.played.length,
    best: game.played.length > 0 ? game.played.reduce((a, b) => (b.points > a.points ? b : a)).word : '—',
    tilesLeft: tilesLeft(game.bounds),
    why,
  });
  game.screen = game.round >= TOTAL_ROUNDS ? 'gameEnd' : 'roundEnd';
  return game;
}

export function nextRound(game) {
  game.round += 1;
  return startRound(game);
}
