// Procedural audio. One job: every sound the game makes, synthesized with
// WebAudio — no audio files, no network, no copyright risk.
let audioCtx = null;
let muted = false;

export function initAudio() {
  if (audioCtx) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AC();
  } catch {
    audioCtx = null;
  }
}

export function setMuted(m) {
  muted = m;
}

export function isMuted() {
  return muted;
}

function tone(freq, dur, type = 'sine', vol = 0.12, when = 0) {
  if (!audioCtx || muted) return;
  try {
    const t0 = audioCtx.currentTime + when;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + dur);
  } catch {
    // Audio is decoration; never let it break the game.
  }
}

export const sfx = {
  click() { tone(660, 0.06, 'triangle', 0.08); },
  tile() { tone(520, 0.07, 'triangle', 0.1); },
  cast() { tone(392, 0.12, 'sine', 0.14); tone(587, 0.16, 'sine', 0.12, 0.07); },
  hit() { tone(180, 0.18, 'square', 0.1); tone(90, 0.22, 'sawtooth', 0.08, 0.02); },
  invalid() { tone(220, 0.12, 'sawtooth', 0.07); tone(180, 0.16, 'sawtooth', 0.07, 0.09); },
  coin() { tone(880, 0.08, 'sine', 0.1); tone(1318, 0.12, 'sine', 0.08, 0.06); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'sine', 0.12, i * 0.11)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.25, 'sine', 0.1, i * 0.13)); },
  draft() { tone(440, 0.1, 'triangle', 0.1); tone(660, 0.14, 'triangle', 0.1, 0.08); },
};
