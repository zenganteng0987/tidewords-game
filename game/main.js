// main.js — the one job: wire the game to the page. It starts the game,
// connects clicks and keys to state.js, and asks render.js to show the result.
// No rules live here; no rendering lives here.
import {
  createGame, startGame, nextRound, pickTile, submitWord, useSandbag,
  clearPick, endRound, pickedWord,
} from './state.js';
import { buildBoardDom, renderAll } from './render.js';

const game = createGame();

function refresh() {
  renderAll(game);
}

buildBoardDom((r, c) => {
  if (game.screen !== 'play') return;
  const note = pickTile(game, r, c);
  if (note) {
    game.feedback = note;
    game.feedbackKind = 'bad';
  }
  refresh();
});

document.getElementById('btn-start').addEventListener('click', () => {
  startGame(game);
  refresh();
});

document.getElementById('btn-play').addEventListener('click', () => {
  if (game.screen !== 'play') return;
  submitWord(game);
  refresh();
});

document.getElementById('btn-clear').addEventListener('click', () => {
  if (game.screen !== 'play') return;
  clearPick(game);
  game.feedback = 'Pick cleared — start a new word.';
  game.feedbackKind = 'info';
  refresh();
});

document.getElementById('btn-sandbag').addEventListener('click', () => {
  if (game.screen !== 'play') return;
  useSandbag(game);
  refresh();
});

document.getElementById('btn-end-round').addEventListener('click', () => {
  if (game.screen !== 'play') return;
  endRound(game, 'ended');
  refresh();
});

document.getElementById('btn-next-round').addEventListener('click', () => {
  if (game.screen === 'gameEnd') startGame(game);
  else nextRound(game);
  refresh();
});

document.addEventListener('keydown', (event) => {
  if (game.screen !== 'play') {
    if (event.key === 'Enter' && game.screen === 'howto') {
      startGame(game);
      refresh();
    }
    return;
  }
  if (event.key === 'Enter') {
    if (pickedWord(game).length >= 3) {
      submitWord(game);
      refresh();
    }
  } else if (event.key === 'Backspace') {
    clearPick(game);
    refresh();
  } else if (event.key === 's' || event.key === 'S') {
    useSandbag(game);
    refresh();
  }
});

refresh();
