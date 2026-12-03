// Morphforge entry point: canvas setup, the fixed-step 60 Hz loop, and the
// ?shot= staging hook the screenshot driver uses.
import { WIDTH, HEIGHT } from './config.js';
import { createGame } from './forge.js';
import { tick } from './forge.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { parseShot, stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = WIDTH;
canvas.height = HEIGHT;

const shot = parseShot();
const state = createGame(shot ? shot.seed : 33);
if (shot) stageShot(state, shot.name);
attachInput(canvas, state);

const status = document.getElementById('status');
let lastStatus = '';
function announce() {
  const msg = state.screen === 'play' ? state.feedback.text : state.screen;
  if (msg !== lastStatus) {
    lastStatus = msg;
    if (status) status.textContent = msg;
  }
}

const STEP = 1 / 60;
let acc = 0;
let last = performance.now();
function frame(now) {
  const t = now / 1000;
  let dt = (now - last) / 1000;
  last = now;
  if (dt > 0.25) dt = 0.25;
  acc += dt;
  while (acc >= STEP) {
    if (!shot) tick(state, STEP);
    acc -= STEP;
  }
  render(ctx, state, t);
  announce();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
