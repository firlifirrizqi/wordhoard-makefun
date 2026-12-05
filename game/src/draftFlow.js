// Draft flow. One job: apply the player's draft pick — add the letter to
// the deck — and move the campaign to the next encounter.
import { advanceAfterDraft } from './campaignMap.js';
import { startEncounter } from './encounterDirector.js';
import { logEvent } from './state.js';

export function pickDraft(state, index) {
  const option = state.draft && state.draft[index];
  if (!option) return false;
  state.player.deck.push(option.letter);
  logEvent(state, `Drafted “${option.letter}” into your deck.`, 'good');
  state.draft = null;
  advanceAfterDraft(state);
  startEncounter(state);
  state.screen = 'battle';
  return true;
}
