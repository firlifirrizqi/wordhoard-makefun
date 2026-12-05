// Debrief screen controller. One job: restart the delve, or go to title.
import { drawDebrief } from './debriefRenderer.js';
import { restartRun } from './endFlow.js';
import { sfx } from './audio.js';

export function renderDebrief(ctx, state) {
  drawDebrief(ctx, state);
}

export function clickDebrief(state) {
  sfx.click();
  restartRun(state);
}

export function keyDebrief(state, key) {
  if (key === 'r' || key === 'R' || key === 'Enter') {
    sfx.click();
    restartRun(state);
  } else if (key === 'Escape') {
    state.screen = 'title';
  }
}
