// Morphforge game state and rules: one-letter morphs, tile scoring, twin targets.
import { ROUND_SECONDS, STEP_TIME_PENALTY, SOLVE_BONUS, SOLVE_SECOND_VALUE, letterValue } from './config.js';
import { isWord } from './words.js';
import { PUZZLES, describePuzzle } from './puzzles.js';
import { mulberry32, shuffled } from './random.js';
import { makeFeedback } from './feedback.js';

export function createGame(seed) {
  const rng = mulberry32(seed);
  const described = PUZZLES.map(describePuzzle);
  const fours = shuffled(described.filter((p) => p.length === 4), rng);
  const fives = shuffled(described.filter((p) => p.length === 5), rng);
  return {
    screen: 'title',
    seed,
    order: [...fours, ...fives],
    puzzleIndex: 0,
    puzzle: null,
    chain: [],
    score: 0,
    forged: 0,
    solved: 0,
    timeLeft: ROUND_SECONDS,
    selPos: 0,
    selLetter: null,
    feedback: makeFeedback('info', 'Pick a letter tile, choose its replacement, then FORGE.'),
    bestChain: [],
    bestChainScore: -1,
    chainScore: 0,
    paused: false,
    lastRating: '',
    flash: 0,
  };
}

export function loadPuzzle(state, index) {
  state.puzzleIndex = index % state.order.length;
  state.puzzle = state.order[state.puzzleIndex];
  state.chain = [state.puzzle.start];
  state.chainScore = 0;
  state.selPos = 0;
  state.selLetter = null;
  state.lastRating = '';
}

export function startRound(state) {
  state.score = 0;
  state.forged = 0;
  state.solved = 0;
  state.timeLeft = ROUND_SECONDS;
  state.bestChain = [];
  state.bestChainScore = -1;
  state.paused = false;
  state.screen = 'play';
  loadPuzzle(state, 0);
  state.feedback = makeFeedback('info', 'Forge one letter at a time — reach EITHER target word.');
}

export function currentWord(state) {
  return state.chain[state.chain.length - 1];
}

export function diffCount(a, b) {
  let n = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++;
  return n;
}

export function changedIndex(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return i;
  return -1;
}

// Apply one fully-formed next word. Returns true when the step was forged.
export function applyWord(state, nextRaw) {
  const next = nextRaw.toLowerCase();
  const cur = currentWord(state);
  if (diffCount(cur, next) !== 1) {
    state.timeLeft = Math.max(0, state.timeLeft - STEP_TIME_PENALTY);
    state.feedback = makeFeedback('error', `−${STEP_TIME_PENALTY}s · change exactly ONE letter (${cur.toUpperCase()} → ${next.toUpperCase()} changes ${diffCount(cur, next)})`);
    state.flash = 0.35;
    return false;
  }
  if (!isWord(next)) {
    state.timeLeft = Math.max(0, state.timeLeft - STEP_TIME_PENALTY);
    state.feedback = makeFeedback('error', `−${STEP_TIME_PENALTY}s · ${next.toUpperCase()} is not a word here`);
    state.flash = 0.35;
    return false;
  }
  const idx = changedIndex(cur, next);
  const stepIndex = state.chain.length - 1;
  const gained = letterValue(next[idx].toUpperCase()) * (4 + stepIndex);
  state.score += gained;
  state.chainScore += gained;
  state.chain.push(next);
  state.selPos = 0;
  state.selLetter = null;
  state.feedback = makeFeedback('good', `+${gained} · ${cur[idx].toUpperCase()}→${next[idx].toUpperCase()} — ${cur.toUpperCase()} becomes ${next.toUpperCase()}`);
  if (state.puzzle.targets.includes(next)) solvePuzzle(state);
  return true;
}

function solvePuzzle(state) {
  const steps = state.chain.length - 1;
  const bonus = SOLVE_BONUS + Math.ceil(state.timeLeft) * SOLVE_SECOND_VALUE;
  state.score += bonus;
  state.chainScore += bonus;
  const rating = steps < state.puzzle.par ? 'FORGED ★' : steps === state.puzzle.par ? 'CLEAN' : 'DONE';
  if (rating === 'FORGED ★') state.forged++;
  state.solved++;
  state.lastRating = rating;
  if (state.chainScore > state.bestChainScore) {
    state.bestChainScore = state.chainScore;
    state.bestChain = state.chain.slice();
  }
  const hit = state.puzzle.targets.find((t) => t === currentWord(state));
  state.feedback = makeFeedback('solve', `${rating} · reached ${hit.toUpperCase()} in ${steps} steps (par ${state.puzzle.par}) · bonus +${bonus}`);
  loadPuzzle(state, state.puzzleIndex + 1);
  state.feedback = makeFeedback('solve', `${rating} · bonus +${bonus} — next puzzle: ${state.puzzle.start.toUpperCase()} → ${state.puzzle.targets.map((t) => t.toUpperCase()).join(' or ')}`);
}

// Forge the pending UI move: selected position + chosen replacement letter.
export function forgePending(state) {
  if (state.selLetter === null) {
    state.feedback = makeFeedback('info', 'Choose a replacement letter first (type it or click the A–Z strip).');
    return false;
  }
  const cur = currentWord(state);
  const next = cur.slice(0, state.selPos) + state.selLetter.toLowerCase() + cur.slice(state.selPos + 1);
  if (next === cur) {
    state.feedback = makeFeedback('error', 'That letter is already there — change exactly ONE letter to a different one.');
    return false;
  }
  return applyWord(state, next);
}

export function tick(state, dt) {
  if (state.screen !== 'play' || state.paused) return;
  if (state.flash > 0) state.flash = Math.max(0, state.flash - dt);
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.screen = 'over';
  }
}
