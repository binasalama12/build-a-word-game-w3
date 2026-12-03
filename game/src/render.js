// Morphforge rendering: deep-teal sea, foam text, letter tiles with tile values.
import { WIDTH, HEIGHT, COLORS, ROUND_SECONDS, letterValue } from './config.js';
import { currentWord, changedIndex } from './forge.js';
import { feedbackColor } from './feedback.js';

// Clickable regions shared with input.js.
export const UI = {
  wordTiles: { x: 548, y: 168, size: 74, gap: 12 },
  azTiles: { x: 548, y: 428, size: 38, gap: 6, perRow: 13 },
  forgeBtn: { x: 1032, y: 596, w: 208, h: 58 },
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function panel(ctx, x, y, w, h, fill = COLORS.panel) {
  roundRect(ctx, x, y, w, h, 14);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function text(ctx, str, x, y, size, color, align = 'left', weight = 700, font = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function wrapText(ctx, str, x, y, maxWidth, size, color, lineHeight) {
  ctx.font = `600 ${size}px Georgia, serif`;
  const words = str.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const trial = line === '' ? w : `${line} ${w}`;
    if (ctx.measureText(trial).width > maxWidth && line !== '') {
      text(ctx, line, x, yy, size, color, 'left', 600);
      line = w;
      yy += lineHeight;
    } else line = trial;
  }
  if (line !== '') text(ctx, line, x, yy, size, color, 'left', 600);
  return yy + lineHeight;
}

// One letter tile; `hot` marks the letter that changed in a chain step.
export function drawTile(ctx, x, y, size, letter, opts = {}) {
  const { hot = false, selected = false, dim = false, ghost = false } = opts;
  roundRect(ctx, x, y, size, size, 9);
  ctx.fillStyle = ghost ? '#0a3540' : hot ? COLORS.tileHot : COLORS.tile;
  ctx.fill();
  ctx.strokeStyle = selected ? COLORS.gold : hot ? COLORS.gold : COLORS.tileEdge;
  ctx.lineWidth = selected ? 4 : 2;
  ctx.stroke();
  text(ctx, letter.toUpperCase(), x + size / 2, y + size / 2 - 3, size * 0.52, ghost ? COLORS.foamDim : hot ? COLORS.ink : COLORS.foam, 'center', 800, 'Verdana, sans-serif');
  text(ctx, String(letterValue(letter.toUpperCase())), x + size - 9, y + size - 10, size * 0.24, hot ? COLORS.ink : COLORS.foamDim, 'center', 700, 'Verdana, sans-serif');
  if (dim) {
    roundRect(ctx, x, y, size, size, 9);
    ctx.fillStyle = 'rgba(4,34,43,0.45)';
    ctx.fill();
  }
}

export function drawWord(ctx, word, x, y, size, gap, opts = {}) {
  const { hotIndex = -1, selectedPos = -1, ghostFrom = -1 } = opts;
  for (let i = 0; i < word.length; i++) {
    drawTile(ctx, x + i * (size + gap), y, size, word[i], {
      hot: i === hotIndex,
      selected: i === selectedPos,
      ghost: ghostFrom >= 0 && i !== ghostFrom,
    });
  }
  return word.length * (size + gap) - gap;
}

function drawBackground(ctx, t) {
  const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  grad.addColorStop(0, COLORS.deepTop);
  grad.addColorStop(1, COLORS.deep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.strokeStyle = 'rgba(47,212,196,0.13)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    ctx.beginPath();
    for (let x = 0; x <= WIDTH; x += 16) {
      const y = 596 + row * 26 + Math.sin(x / 90 + row * 1.7 + t * 0.4) * 7;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(220,247,238,0.20)';
  for (let i = 0; i < 26; i++) {
    const bx = (i * 197) % WIDTH;
    const by = (i * 89 + Math.floor(t * 12 + i * 30) % 700) % HEIGHT;
    ctx.beginPath();
    ctx.arc(bx, by, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHud(ctx, state) {
  panel(ctx, 28, 18, 1224, 62);
  text(ctx, `SCORE ${state.score.toLocaleString('en-US')}`, 52, 50, 30, COLORS.foam, 'left', 800, 'Verdana, sans-serif');
  text(ctx, `FORGED ★ ${state.forged}   ·   SOLVED ${state.solved}`, 640, 50, 26, COLORS.gold, 'center', 800, 'Verdana, sans-serif');
  const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);
  const urgent = state.timeLeft <= 10;
  roundRect(ctx, 876, 34, 218, 32, 8);
  ctx.fillStyle = '#062a33';
  ctx.fill();
  roundRect(ctx, 876, 34, Math.max(6, 218 * frac), 32, 8);
  ctx.fillStyle = urgent ? COLORS.red : COLORS.teal;
  ctx.fill();
  text(ctx, `TIME ${Math.ceil(state.timeLeft)}s`, 1228, 50, 26, urgent ? COLORS.red : COLORS.foam, 'right', 800, 'Verdana, sans-serif');
}

function drawTitle(ctx, state, t) {
  text(ctx, 'MORPHFORGE', 640, 92, 96, COLORS.foam, 'center', 900);
  text(ctx, 'A One-Letter Forge word game on deep-teal seas', 640, 158, 30, COLORS.teal, 'center', 600);
  panel(ctx, 300, 196, 680, 62, '#0d4a42');
  text(ctx, '★ TWIN TARGETS — two harbours on every chart; reaching EITHER one wins ★', 640, 228, 24, COLORS.gold, 'center', 800);
  panel(ctx, 190, 282, 900, 330);
  text(ctx, 'HOW TO PLAY — ONE-LETTER FORGE', 640, 314, 30, COLORS.foam, 'center', 800);
  const lines = [
    'Start at the START word. Change exactly ONE letter per forge to make a new',
    'real word, and sail your chain of words across the chart to a target.',
    'TWIN TARGETS: every puzzle shows TWO target words — reach EITHER one',
    'and the puzzle is complete. Pick the nearer harbour, or switch mid-chain!',
    'Score: the new letter\u2019s tile value (A=1 \u2026 Z=26) \u00d7 (4 + step number).',
    'Solve bonus: +100 plus +5 for every second left on the clock.',
    'Par = shortest route + 2 steps. Finish under par to earn a FORGED \u2605.',
    'A bad forge (not a word here / more than one letter changed) costs \u22123 seconds.',
    'Controls: click a letter tile to choose its position, type a letter or click',
    'the A\u2013Z strip, then ENTER or the FORGE button. BACKSPACE cancels, SHIFT+P pauses.',
  ];
  lines.forEach((ln, i) => text(ctx, ln, 640, 356 + i * 27, 21, i === 2 || i === 3 ? COLORS.gold : COLORS.foamDim, 'center', 600));
  const blink = Math.floor(t * 1.6) % 2 === 0;
  text(ctx, 'ENTER \u2014 START FORGING', 640, 668, 34, blink ? COLORS.gold : COLORS.foam, 'center', 900);
}

function drawChain(ctx, state) {
  panel(ctx, 28, 96, 472, 596);
  text(ctx, 'FORGED CHAIN', 52, 126, 24, COLORS.teal, 'left', 800, 'Verdana, sans-serif');
  text(ctx, `${state.chain.length} word${state.chain.length === 1 ? '' : 's'} · chain score ${state.chainScore}`, 476, 126, 19, COLORS.foamDim, 'right', 600, 'Verdana, sans-serif');
  const size = 40;
  const gap = 6;
  const rowH = 56;
  const maxRows = 9;
  const rows = state.chain.slice(-maxRows);
  const offset = state.chain.length - rows.length;
  rows.forEach((word, r) => {
    const y = 148 + r * rowH;
    if (r > 0) text(ctx, '\u2193', 66, y - 8, 20, COLORS.teal, 'center', 800);
    const prev = state.chain[offset + r - 1];
    const hot = prev ? changedIndex(prev, word) : -1;
    drawWord(ctx, word, 92, y, size, gap, { hotIndex: hot });
    if (state.puzzle.targets.includes(word)) text(ctx, '\u2605 TARGET', 330, y + 20, 20, COLORS.gold, 'left', 800, 'Verdana, sans-serif');
  });
  if (state.chain.length > maxRows) text(ctx, `\u2026 ${state.chain.length - maxRows} earlier words above`, 52, 668, 17, COLORS.foamDim, 'left', 600);
}

function drawPlay(ctx, state) {
  drawHud(ctx, state);
  drawChain(ctx, state);
  panel(ctx, 524, 96, 728, 596);
  const p = state.puzzle;
  text(ctx, `PUZZLE ${state.solved + 1} \u00b7 ${p.length}-LETTER WATERS`, 548, 126, 21, COLORS.teal, 'left', 800, 'Verdana, sans-serif');
  if (state.lastRating) text(ctx, `last: ${state.lastRating}`, 1228, 126, 20, COLORS.gold, 'right', 700, 'Verdana, sans-serif');
  const cur = currentWord(state);
  const preview = state.selLetter
    ? cur.slice(0, state.selPos) + state.selLetter.toLowerCase() + cur.slice(state.selPos + 1)
    : cur;
  text(ctx, 'NOW SAILING FROM', 548, 152, 18, COLORS.foamDim, 'left', 700, 'Verdana, sans-serif');
  drawWord(ctx, preview, UI.wordTiles.x, UI.wordTiles.y, UI.wordTiles.size, UI.wordTiles.gap, { selectedPos: state.selPos, ghostFrom: state.selLetter ? state.selPos : -1 });
  // Twin target boxes.
  const tw = 336;
  p.targets.forEach((target, i) => {
    const x = 548 + i * (tw + 24);
    panel(ctx, x, 262, tw, 118, i === 0 ? '#0d4a42' : '#274a6e');
    text(ctx, `TARGET ${i === 0 ? 'A' : 'B'}`, x + 16, 284, 19, COLORS.gold, 'left', 800, 'Verdana, sans-serif');
    drawWord(ctx, target, x + 16, 300, 46, 7);
  });
  text(ctx, `TWIN TARGETS \u2014 reach EITHER one \u00b7 par ${p.par} steps \u00b7 nearest route ${p.nearest}`, 548, 404, 21, COLORS.gold, 'left', 800, 'Verdana, sans-serif');
  // A-Z strip.
  for (let i = 0; i < 26; i++) {
    const row = Math.floor(i / UI.azTiles.perRow);
    const col = i % UI.azTiles.perRow;
    const ch = String.fromCharCode(65 + i);
    drawTile(ctx, UI.azTiles.x + col * (UI.azTiles.size + UI.azTiles.gap), UI.azTiles.y + row * (UI.azTiles.size + UI.azTiles.gap), UI.azTiles.size, ch, { selected: state.selLetter === ch });
  }
  text(ctx, 'Pick a position on the big word \u00b7 type or click a letter \u00b7 ENTER / FORGE', 548, 540, 18, COLORS.foamDim, 'left', 600);
  // Feedback box.
  panel(ctx, 548, 556, 460, 98, '#07303a');
  wrapText(ctx, state.feedback.text, 566, 578, 428, 21, feedbackColor(state.feedback.kind, COLORS), 26);
  // Forge button.
  const b = UI.forgeBtn;
  roundRect(ctx, b.x, b.y, b.w, b.h, 12);
  ctx.fillStyle = COLORS.tealDark;
  ctx.fill();
  ctx.strokeStyle = COLORS.teal;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'FORGE \u2692', b.x + b.w / 2, b.y + b.h / 2, 28, COLORS.foam, 'center', 900, 'Verdana, sans-serif');
  if (state.paused) {
    ctx.fillStyle = 'rgba(4,34,43,0.72)';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    text(ctx, 'PAUSED \u2014 SHIFT+P to resume', 640, 360, 44, COLORS.foam, 'center', 900);
  }
}

function drawOver(ctx, state) {
  text(ctx, 'TIME! THE FORGE COOLS', 640, 120, 64, COLORS.foam, 'center', 900);
  text(ctx, `FINAL SCORE ${state.score.toLocaleString('en-US')}`, 640, 208, 54, COLORS.gold, 'center', 900, 'Verdana, sans-serif');
  text(ctx, `Puzzles solved ${state.solved} \u00b7 FORGED \u2605 \u00d7 ${state.forged}`, 640, 268, 30, COLORS.teal, 'center', 700, 'Verdana, sans-serif');
  panel(ctx, 190, 310, 900, 240);
  text(ctx, 'BEST CHAIN', 640, 344, 28, COLORS.foam, 'center', 800, 'Verdana, sans-serif');
  const chain = state.bestChain.length > 0 ? state.bestChain : state.chain;
  const label = chain.map((w) => w.toUpperCase()).join('  \u2192  ');
  wrapText(ctx, label, 230, 396, 820, 30, COLORS.foam, 42);
  text(ctx, `best chain score ${Math.max(0, state.bestChainScore)}`, 640, 516, 22, COLORS.foamDim, 'center', 600, 'Verdana, sans-serif');
  text(ctx, 'ENTER \u2014 PLAY AGAIN', 640, 622, 36, COLORS.gold, 'center', 900);
}

export function render(ctx, state, t) {
  drawBackground(ctx, t);
  if (state.screen === 'title') drawTitle(ctx, state, t);
  else if (state.screen === 'play') drawPlay(ctx, state);
  else drawOver(ctx, state);
  if (state.flash > 0) {
    ctx.fillStyle = `rgba(255,82,82,${(state.flash * 0.35).toFixed(3)})`;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }
}
