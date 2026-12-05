// How-to-play screen controller. One job: begin the delve from the rules.
import { drawHowTo } from './howToRenderer.js';
import { startEncounter } from './encounterDirector.js';
import { sfx } from './audio.js';

export function renderHowTo(ctx, state) {
  drawHowTo(ctx, state);
}

export function clickHowTo(state) {
  sfx.click();
  state.screen = 'battle';
  startEncounter(state);
}

export function keyHowTo(state, key) {
  if (key === 'Enter' || key === ' ') clickHowTo(state);
  else if (key === 'Escape') state.screen = 'title';
}
