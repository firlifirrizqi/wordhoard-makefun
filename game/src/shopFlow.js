// Shop flow. One job: leave the shop — heal a little, advance to the next
// act, and start its first encounter.
import { advanceAfterShop } from './campaignMap.js';
import { startEncounter } from './encounterDirector.js';
import { logEvent } from './state.js';

export function leaveShop(state) {
  const heal = 8;
  state.player.hp = Math.min(state.player.maxHp, state.player.hp + heal);
  logEvent(state, `You rest at the shop. +${heal} HP.`, 'good');
  state.shop = null;
  advanceAfterShop(state);
  startEncounter(state);
  state.screen = 'battle';
}
