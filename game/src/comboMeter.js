// Combo meter. One job: the streak multiplier for valid words in a row.
import { TUNING } from './config.js';

export function comboMultiplier(combo) {
  return Math.min(TUNING.comboCap, 1 + combo * TUNING.comboStep);
}

export function bumpCombo(state) {
  state.combo += 1;
  if (state.combo > state.comboBest) state.comboBest = state.combo;
}

export function resetCombo(state) {
  // Lucky Charm keeps the streak alive through a bad word.
  if (state.player.relics.includes('lucky-charm')) return;
  state.combo = 0;
}
