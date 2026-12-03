// Morphforge configuration: canvas size, round timing, scoring and the deep-sea palette.
export const WIDTH = 1280;
export const HEIGHT = 720;
export const ROUND_SECONDS = 75;
export const STEP_TIME_PENALTY = 3;
export const SOLVE_BONUS = 100;
export const SOLVE_SECOND_VALUE = 5;
export const PAR_SLACK = 2; // par = shortest route + 2, so a clean shortest run beats par

export const COLORS = {
  deep: '#04222b',
  deepTop: '#07333d',
  panel: '#0a3d47',
  panelEdge: '#17616e',
  foam: '#dcf7ee',
  foamDim: '#9fd8c9',
  teal: '#2fd4c4',
  tealDark: '#128a80',
  gold: '#ffc857',
  coral: '#ff7a66',
  red: '#ff5252',
  tile: '#0e4a56',
  tileEdge: '#2a7d8c',
  tileHot: '#ffe9a8',
  ink: '#03222a',
};

export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

export function letterValue(ch) {
  return LETTER_VALUES[ch] ?? 0;
}
