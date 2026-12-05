// Title screen controller. One job: start the delve, or open how-to-play.
import { drawTitle } from './titleRenderer.js';
import { startEncounter } from './encounterDirector.js';
import { sfx, initAudio } from './audio.js';

export function renderTitle(ctx, state, ui, t) {
  drawTitle(ctx, state, ui, t);
}

export function clickTitle(state) {
  initAudio();
  sfx.click();
  state.screen = 'battle';
  startEncounter(state);
}

export function keyTitle(state, key) {
  if (key === 'Enter' || key === ' ') {
    clickTitle(state);
  } else if (key === 'h' || key === 'H') {
    initAudio();
    state.screen = 'howto';
  }
}
