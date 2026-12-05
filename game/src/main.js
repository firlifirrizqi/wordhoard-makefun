// WORDHOARD — A Word-Deckbuilder Delve.
// One small, complete, original word game: spell words to strike, rare letters
// hit harder, draft letters between encounters, buy relics, beat 3 acts and
// 3 bosses to reclaim the Last Dictionary. Vanilla canvas 2D + WebAudio,
// no libraries, no network, no files outside game/.
// Bootstraps the run, wires input, runs the frame loop, and stages the
// deterministic ?shot= scenes for screenshots.
import { setupCanvas, clearCanvas } from './render.js';
import { createRun } from './state.js';
import { loadLexicon } from './lexicon.js';
import { loadBestRun } from './runHistory.js';
import { currentScreen } from './screens.js';
import { attachInput } from './input.js';
import { initAudio, setMuted, isMuted } from './audio.js';
import { stageShot } from './shots.js';
import { finishRun, restartRun } from './endFlow.js';
import { updateParticles } from './particles.js';
import { updateFloats } from './floatingText.js';
import { updateBanner } from './bannerRenderer.js';

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') || '1', 10);
const seed = Number.isFinite(seedParam) ? seedParam : 1;

const { canvas, ctx } = setupCanvas();

const ui = {
  particles: [],
  floats: [],
  banner: null,
  hover: null,
};

let state = null;
let frames = 0;
let lastT = performance.now();

async function boot() {
  await loadLexicon();
  if (shotName) {
    state = stageShot(shotName, seed) || createRun(seed);
  } else {
    state = createRun(Date.now() % 2147483647);
    state.best = loadBestRun();
  }
  window.__game = state;
  window.__ui = ui;

  attachInput(canvas, {
    onClick(x, y) {
      initAudio();
      currentScreen(state).click(state, x, y, ui);
    },
    onKey(key) {
      initAudio();
      // In battle, every letter key spells — R and M are letters there, not
      // shortcuts. Global shortcuts live on the other screens only.
      if (state.screen !== 'battle') {
        if (key === 'm' || key === 'M') {
          setMuted(!isMuted());
          state.muted = isMuted();
          return;
        }
        if (key === 'r' || key === 'R') {
          if (state.screen === 'debrief' || state.screen === 'gameover') {
            restartRun(state);
          }
          return;
        }
      }
      if (key === 'Escape' && state.screen !== 'title') {
        state.screen = 'title';
        return;
      }
      currentScreen(state).key(state, key, ui);
    },
    onHover(x, y) {
      ui.hover = { x, y };
    },
  });

  requestAnimationFrame(frame);
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  const t = now / 1000;
  frames += 1;

  if ((state.screen === 'debrief' || state.screen === 'gameover') && !state.graded) {
    finishRun(state);
    state.graded = true;
  }

  updateParticles(ui, dt);
  updateFloats(ui, dt);
  updateBanner(ui, dt);

  clearCanvas();
  currentScreen(state).render(ctx, state, ui, t);

  if (shotName && frames >= 2 && !window.__shotReady) {
    window.__shotReady = true;
  }
  requestAnimationFrame(frame);
}

boot();
