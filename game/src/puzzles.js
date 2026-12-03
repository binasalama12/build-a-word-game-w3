// Morphforge puzzles: sea & sailing START words, each with TWIN TARGETS.
// Par for a puzzle is the shortest one-letter route to the NEARER target, plus
// the forge slack in config (PAR_SLACK), so a clean shortest run beats par.
import { WORD_SETS } from './words.js';
import { PAR_SLACK } from './config.js';

// Breadth-first shortest path between two words over this game's own word list.
export function bfsPath(start, target) {
  const set = WORD_SETS[start.length];
  if (!set || !set.has(start) || !set.has(target)) return null;
  const prev = new Map([[start, null]]);
  const queue = [start];
  while (queue.length > 0) {
    const word = queue.shift();
    if (word === target) break;
    for (let i = 0; i < word.length; i++) {
      for (let code = 97; code <= 122; code++) {
        const next = word.slice(0, i) + String.fromCharCode(code) + word.slice(i + 1);
        if (next !== word && set.has(next) && !prev.has(next)) {
          prev.set(next, word);
          queue.push(next);
        }
      }
    }
  }
  if (!prev.has(target)) return null;
  const path = [];
  let cur = target;
  while (cur !== null) {
    path.unshift(cur);
    cur = prev.get(cur);
  }
  return path;
}

export function bfsDistance(start, target) {
  const path = bfsPath(start, target);
  return path === null ? Infinity : path.length - 1;
}

// Each entry: a start word and its two targets (either one completes the puzzle).
export const PUZZLES = [
  { start: 'sail', targets: ['ship', 'wave'] },
  { start: 'boat', targets: ['port', 'seal'] },
  { start: 'hull', targets: ['salt', 'seal'] },
  { start: 'dock', targets: ['sand', 'wave'] },
  { start: 'port', targets: ['surf', 'rope'] },
  { start: 'reef', targets: ['seal', 'wind'] },
  { start: 'mist', targets: ['wind', 'port'] },
  { start: 'foam', targets: ['port', 'wave'] },
  { start: 'clam', targets: ['seal', 'ship'] },
  { start: 'gale', targets: ['tide', 'sand'] },
  { start: 'deck', targets: ['fish', 'port'] },
  { start: 'rope', targets: ['wave', 'tide'] },
  { start: 'shell', targets: ['shore', 'storm'] },
  { start: 'piers', targets: ['pearl', 'boats'] },
  { start: 'boats', targets: ['pearl', 'piers'] },
  { start: 'pearl', targets: ['piers', 'boats'] },
];

// Full puzzle record with both shortest routes and the par a player must beat.
export function describePuzzle(puzzle) {
  const routes = puzzle.targets.map((t) => bfsPath(puzzle.start, t));
  const distances = routes.map((r) => (r === null ? Infinity : r.length - 1));
  const nearest = Math.min(...distances);
  return {
    start: puzzle.start,
    targets: puzzle.targets.slice(),
    routes,
    distances,
    nearest,
    par: nearest + PAR_SLACK,
    length: puzzle.start.length,
  };
}
