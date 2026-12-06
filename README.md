# Tidewords

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/zenganteng0987/tidewords-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/zenganteng0987/tidewords-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete word game that runs in desktop Chrome with no install and no network. Spell words on a 6×6 letter board — with a twist: **every word you play pulls the tide one edge closer**. The board shrinks with each word, so the sea is the clock. Score before it takes the last tile.

## The twist

- Each word you play sinks one edge of the board: bottom row, then right column, then top row, then left column, then one layer in again.
- A word costs the same one edge whether it is 3 letters or 7 — so long words are worth more. 10 points a letter, plus a length bonus (4 letters +10, 5 letters +20, 6 or more +30).
- Letters standing on the edge about to sink pay +5 extra each: use them before they drown.
- One sandbag a round holds the tide still for one word.
- Three rounds; round 2 pays ×1.5, round 3 pays ×2. Clear the whole board for a +50 bonus.

## How to play

1. Click letters that touch each other (sideways, up and down, or diagonally) to spell a word of at least 3 letters, then Play word.
2. Watch the tide banner: it always says which edge sinks next. Letters on that edge are dashed in coral — save them first.
3. End the round early with End round when no word is left, or play until the sea takes the last tile.

Controls: mouse — click letters, then Play word. Keyboard — `Enter` plays the word, `Backspace` clears the pick, `S` sets a sandbag.

## Run it

Serve `game/` with any static server and open `game/index.html`, or run `node serve.ts` and open http://localhost:8080.
