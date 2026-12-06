// render.js — the one job: turn game state into what the player sees.
// It rebuilds the board and the HUD from state, and shows one screen at a time.
// Nothing here decides rules; state.js does that.
import { tidePreview, pickedWord } from './state.js';

const $ = (id) => document.getElementById(id);

function showScreen(name) {
  for (const screen of ['howto', 'play', 'end']) {
    $(`screen-${screen}`).hidden = screen !== name;
  }
}

/** Build the board's tiles once; later renders only update classes and letters. */
export function buildBoardDom(onTile) {
  const board = $('board');
  board.innerHTML = '';
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'tile';
      tile.dataset.r = String(r);
      tile.dataset.c = String(c);
      tile.setAttribute('aria-label', `row ${r + 1} column ${c + 1}`);
      tile.addEventListener('click', () => onTile(r, c));
      board.appendChild(tile);
    }
  }
}

function renderBoard(game) {
  const preview = tidePreview(game);
  const doomed = new Set(preview.cells.map(([r, c]) => `${r},${c}`));
  const picked = new Set(game.pick.map(([r, c]) => `${r},${c}`));
  for (const tile of document.querySelectorAll('#board .tile')) {
    const r = Number(tile.dataset.r);
    const c = Number(tile.dataset.c);
    const letter = game.grid[r][c];
    const key = `${r},${c}`;
    tile.textContent = letter === null ? '' : letter.toUpperCase();
    tile.classList.toggle('sunk', letter === null);
    tile.classList.toggle('picked', picked.has(key));
    tile.classList.toggle('doomed', letter !== null && doomed.has(key));
    tile.disabled = letter === null;
    tile.setAttribute('aria-label', letter === null ? 'drowned tile' : `letter ${letter.toUpperCase()}, row ${r + 1} column ${c + 1}`);
  }
  $('tide-next').textContent = game.sandbagHeld
    ? 'Sandbag holding — the tide waits for your next word.'
    : `Next the tide takes ${preview.label}. Use those letters first — they pay extra.`;
}

function renderHud(game) {
  $('hud-round').textContent = `Round ${game.round} of 3`;
  $('hud-score').textContent = `Score ${game.score}`;
  $('hud-round-score').textContent = `This round ${game.roundScore}`;
  const word = pickedWord(game);
  $('current-word').textContent = word === '' ? 'Pick letters that touch…' : word.toUpperCase();
  $('current-word').classList.toggle('empty', word === '');
  $('btn-play').disabled = word.length < 3;
  $('btn-clear').disabled = word.length === 0;
  $('btn-sandbag').disabled = game.sandbags <= 0 || game.sandbagHeld;
  $('btn-sandbag').textContent = game.sandbagHeld
    ? 'Sandbag holding'
    : `Sandbag (${game.sandbags} left)`;
  const feedback = $('feedback');
  feedback.textContent = game.feedback;
  feedback.className = `feedback ${game.feedbackKind}`;
}

function renderPlayed(game) {
  const list = $('played-list');
  list.innerHTML = '';
  if (game.played.length === 0) {
    const li = document.createElement('li');
    li.className = 'played-empty';
    li.textContent = 'No words yet this round.';
    list.appendChild(li);
    return;
  }
  for (const entry of [...game.played].reverse()) {
    const li = document.createElement('li');
    li.textContent = `${entry.word.toUpperCase()} +${entry.points}${entry.saved > 0 ? ` (${entry.saved} saved)` : ''}`;
    list.appendChild(li);
  }
}

function renderEnd(game) {
  const last = game.rounds[game.rounds.length - 1];
  if (game.screen === 'gameEnd') {
    $('end-title').textContent = 'The sea has the whole board.';
    $('end-sub').textContent = `Game over — you scored ${game.score} points in 3 rounds.`;
  } else {
    $('end-title').textContent = `Round ${last.round} over — ${last.why === 'cleared' ? 'board cleared!' : 'you ended the round.'}`;
    $('end-sub').textContent = `Round score ${last.score} · ${last.words} words · best word ${last.best.toUpperCase()} · ${last.tilesLeft} tiles left standing.`;
  }
  const rows = $('end-rows');
  rows.innerHTML = '';
  for (const round of game.rounds) {
    const li = document.createElement('li');
    li.textContent = `Round ${round.round} — ${round.score} points, ${round.words} words, best ${round.best.toUpperCase()}`;
    rows.appendChild(li);
  }
  const best = game.bestWord;
  $('end-best').textContent = best ? `Best word of the game: ${best.word.toUpperCase()} (+${best.points})` : '';
  $('btn-next-round').textContent = game.screen === 'gameEnd' ? 'Play again' : `Start round ${game.round + 1}`;
}

export function renderAll(game) {
  if (game.screen === 'howto') {
    showScreen('howto');
    return;
  }
  if (game.screen === 'play') {
    showScreen('play');
    renderBoard(game);
    renderHud(game);
    renderPlayed(game);
    return;
  }
  showScreen('end');
  renderEnd(game);
}
