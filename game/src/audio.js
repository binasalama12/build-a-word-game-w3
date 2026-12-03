// Tiny WebAudio beeps for the forge. Silent when audio is unavailable or blocked.
let ctx = null;

function ac() {
  if (ctx === null) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      ctx = false;
    }
  }
  return ctx || null;
}

export function beep(freq, seconds, type = 'sine', gain = 0.05) {
  const a = ac();
  if (!a) return;
  try {
    const osc = a.createOscillator();
    const g = a.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + seconds);
    osc.connect(g).connect(a.destination);
    osc.start();
    osc.stop(a.currentTime + seconds);
  } catch {
    /* audio is decoration only */
  }
}

export function soundForge() {
  beep(660, 0.09, 'triangle');
  setTimeout(() => beep(880, 0.1, 'triangle'), 60);
}

export function soundError() {
  beep(140, 0.16, 'sawtooth', 0.04);
}

export function soundSolve() {
  beep(523, 0.1, 'triangle');
  setTimeout(() => beep(659, 0.1, 'triangle'), 80);
  setTimeout(() => beep(784, 0.16, 'triangle'), 160);
}
