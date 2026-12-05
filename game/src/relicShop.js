// Relic shop logic. One job: buying a relic — check the price, take the
// coins, add the relic, say what happened.
import { relicById } from './relicCatalog.js';
import { logEvent } from './state.js';

export function canBuy(state, relicId) {
  const relic = relicById(relicId);
  if (!relic) return { ok: false, reason: 'No such relic.' };
  if (state.player.relics.includes(relicId)) return { ok: false, reason: 'Already owned.' };
  if (state.player.coins < relic.cost) return { ok: false, reason: `Need ${relic.cost} coins.` };
  return { ok: true, reason: '' };
}

export function buyRelic(state, relicId) {
  const check = canBuy(state, relicId);
  if (!check.ok) return check;
  const relic = relicById(relicId);
  state.player.coins -= relic.cost;
  state.player.relics.push(relicId);
  state.stats.relicsBought += 1;
  logEvent(state, `Bought ${relic.name} for ${relic.cost} coins.`, 'good');
  return { ok: true, reason: `${relic.name} is yours!` };
}
