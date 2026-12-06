// tide.js — the one job: the tide. It knows which edge of the board sinks next
// and what "sinking" does to the board's bounds. Pure functions, no DOM.
// The tide walks clockwise: bottom row, right column, top row, left column,
// then again one layer in. The tide is the game's clock: no timer, just water.
export const TIDE_ORDER = ['bottom', 'right', 'top', 'left'];

export const EDGE_LABEL = {
  bottom: 'the bottom row',
  right: 'the right column',
  top: 'the top row',
  left: 'the left column',
};

/** Which edge sinks on step `step` (0-based, counting edges sunk so far this round). */
export function nextEdge(step) {
  return TIDE_ORDER[step % TIDE_ORDER.length];
}

/**
 * The board's living bounds. Start: { top: 0, bottom: size - 1, left: 0, right: size - 1 }.
 * Sinking one edge moves one bound one cell inward and returns the cells it took.
 */
export function sinkEdge(bounds, edge) {
  const taken = [];
  if (edge === 'bottom') {
    for (let c = bounds.left; c <= bounds.right; c++) taken.push([bounds.bottom, c]);
    return { bounds: { ...bounds, bottom: bounds.bottom - 1 }, taken };
  }
  if (edge === 'right') {
    for (let r = bounds.top; r <= bounds.bottom; r++) taken.push([r, bounds.right]);
    return { bounds: { ...bounds, right: bounds.right - 1 }, taken };
  }
  if (edge === 'top') {
    for (let c = bounds.left; c <= bounds.right; c++) taken.push([bounds.top, c]);
    return { bounds: { ...bounds, top: bounds.top + 1 }, taken };
  }
  for (let r = bounds.top; r <= bounds.bottom; r++) taken.push([r, bounds.left]);
  return { bounds: { ...bounds, left: bounds.left + 1 }, taken };
}

/** The cells of the edge that will sink next, so the board can warn the player. */
export function doomedCells(bounds, edge) {
  return sinkEdge(bounds, edge).taken;
}

/** True when the bounds have crossed: no tiles left, the round is over. */
export function boardGone(bounds) {
  return bounds.top > bounds.bottom || bounds.left > bounds.right;
}

/** How many tiles are still standing inside the bounds. */
export function tilesLeft(bounds) {
  if (boardGone(bounds)) return 0;
  return (bounds.bottom - bounds.top + 1) * (bounds.right - bounds.left + 1);
}
