// Keyboard and mouse input: tile clicks pick a position, the A-Z strip and
// physical keys pick the replacement letter, ENTER / the FORGE button forges.
import { UI } from './render.js';
import { currentWord, forgePending, startRound } from './forge.js';
import { soundForge, soundError, soundSolve } from './audio.js';

function afterForge(state, ok) {
  if (ok) {
    if (state.lastRating) soundSolve();
    else soundForge();
  } else soundError();
}

export function attachInput(canvas, state) {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      if (state.screen === 'title' || state.screen === 'over') startRound(state);
      else if (state.screen === 'play' && !state.paused) afterForge(state, forgePending(state));
      e.preventDefault();
      return;
    }
    if (state.screen !== 'play') return;
    if (e.key === 'P' && e.shiftKey) {
      state.paused = !state.paused;
      e.preventDefault();
      return;
    }
    if (state.paused) return;
    if (e.key === 'Backspace') {
      state.selLetter = null;
      e.preventDefault();
      return;
    }
    if (/^[a-zA-Z]$/.test(e.key)) state.selLetter = e.key.toUpperCase();
  });

  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1280;
    const y = ((e.clientY - rect.top) / rect.height) * 720;
    if (state.screen !== 'play' || state.paused) return;
    // Big current-word tiles: choose the position to change.
    const wt = UI.wordTiles;
    const len = currentWord(state).length;
    for (let i = 0; i < len; i++) {
      const tx = wt.x + i * (wt.size + wt.gap);
      if (x >= tx && x <= tx + wt.size && y >= wt.y && y <= wt.y + wt.size) {
        state.selPos = i;
        return;
      }
    }
    // A-Z strip.
    const az = UI.azTiles;
    for (let i = 0; i < 26; i++) {
      const row = Math.floor(i / az.perRow);
      const col = i % az.perRow;
      const tx = az.x + col * (az.size + az.gap);
      const ty = az.y + row * (az.size + az.gap);
      if (x >= tx && x <= tx + az.size && y >= ty && y <= ty + az.size) {
        state.selLetter = String.fromCharCode(65 + i);
        return;
      }
    }
    // FORGE button.
    const b = UI.forgeBtn;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) afterForge(state, forgePending(state));
  });
}
