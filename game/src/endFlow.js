// End flow. One job: wrap a finished run up — grade it, remember the best
// run, and restart cleanly.
import { computeGrade } from './debriefStats.js';
import { saveBestRun } from './runHistory.js';
import { createRun } from './state.js';
import { startEncounter } from './encounterDirector.js';

export function finishRun(state) {
  state.result = state.result || (state.player.hp <= 0 ? 'lost' : 'won');
  state.grade = computeGrade(state.stats, state.result);
  saveBestRun(state);
}

export function restartRun(state, seed) {
  const fresh = createRun(seed ?? Date.now() % 2147483647);
  fresh.muted = state.muted;
  fresh.best = state.best;
  Object.keys(fresh).forEach((k) => { state[k] = fresh[k]; });
  state.screen = 'battle';
  startEncounter(state);
}
