// Deterministic screenshot staging: builds real game states with the game's
// own rules (routes come from the puzzle BFS), never a painted fake scene.
import { WORD_SETS } from './words.js';
import { startRound, loadPuzzle, applyWord, currentWord } from './forge.js';

export function parseShot() {
  const q = new URLSearchParams(window.location.search);
  const shot = q.get('shot');
  if (!shot) return null;
  return { name: shot, seed: Number(q.get('seed') || '33') };
}

function nearestRoute(puzzle) {
  let best = null;
  for (const route of puzzle.routes) {
    if (route && (best === null || route.length < best.length)) best = route;
  }
  return best;
}

function longestRoute(puzzle) {
  let best = null;
  for (const route of puzzle.routes) {
    if (route && (best === null || route.length > best.length)) best = route;
  }
  return best;
}

function solveCurrent(state) {
  const route = nearestRoute(state.puzzle);
  for (let i = 1; i < route.length; i++) applyWord(state, route[i]);
}

// A valid one-letter neighbour that is neither a target nor already chained:
// used so the 'play' scene shows three forged steps without solving early.
function detourWord(state) {
  const cur = currentWord(state);
  const set = WORD_SETS[cur.length];
  for (let i = 0; i < cur.length; i++) {
    for (let code = 97; code <= 122; code++) {
      const next = cur.slice(0, i) + String.fromCharCode(code) + cur.slice(i + 1);
      if (next !== cur && set.has(next) && !state.puzzle.targets.includes(next) && !state.chain.includes(next)) return next;
    }
  }
  return null;
}

export function stageShot(state, name) {
  if (name === 'howto') {
    state.screen = 'title';
    return;
  }
  startRound(state);
  if (name === 'play') {
    const route = nearestRoute(state.puzzle);
    applyWord(state, route[1]);
    applyWord(state, route[2]);
    const detour = detourWord(state);
    if (detour) applyWord(state, detour);
    return;
  }
  if (name === 'rush') {
    while (state.forged < 2) solveCurrent(state);
    // Find a later puzzle whose longer twin route has at least five steps
    // (the nearer target may be close; the far harbour gives a long chain).
    for (let k = 0; k < state.order.length; k++) {
      const idx = (state.puzzleIndex + k) % state.order.length;
      const route = longestRoute(state.order[idx]);
      if (route && route.length - 1 >= 5) {
        loadPuzzle(state, idx);
        for (let i = 1; i <= 4; i++) applyWord(state, route[i]);
        break;
      }
    }
    state.timeLeft = 9;
    return;
  }
  if (name === 'over') {
    for (let n = 0; n < 4; n++) solveCurrent(state);
    state.timeLeft = 0;
    state.screen = 'over';
  }
}
