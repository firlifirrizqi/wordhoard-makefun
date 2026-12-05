// Campaign map. One job: where the run goes after an encounter is won —
// draft, shop, next act, or the final debrief.
import { TUNING } from './config.js';

export function nextStepAfterWin(state) {
  if (state.encounter === TUNING.encountersPerAct) {
    // Boss beaten.
    if (state.act === TUNING.acts) return 'debrief';
    return 'shop';
  }
  return 'draft';
}

export function advanceAfterShop(state) {
  state.act += 1;
  state.encounter = 1;
}

export function advanceAfterDraft(state) {
  state.encounter += 1;
}

export function campaignLabel(state) {
  return `Act ${state.act} — Encounter ${state.encounter} of ${TUNING.encountersPerAct}`;
}

export function encountersDone(state) {
  return (state.act - 1) * TUNING.encountersPerAct + (state.encounter - 1);
}

export function totalEncounters() {
  return TUNING.acts * TUNING.encountersPerAct;
}
