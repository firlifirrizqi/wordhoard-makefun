// Game-over screen controller. One job: restart the delve, or go to title.
import { drawGameOver } from './gameOverRenderer.js';
import { restartRun } from './endFlow.js';
import { sfx } from './audio.js';

export function renderGameOver(ctx, state) {
  drawGameOver(ctx, state);
}

export function clickGameOver(state) {
  sfx.click();
  restartRun(state);
}

export function keyGameOver(state, key) {
  if (key === 'r' || key === 'R' || key === 'Enter') {
    sfx.click();
    restartRun(state);
  } else if (key === 'Escape') {
    state.screen = 'title';
  }
}
