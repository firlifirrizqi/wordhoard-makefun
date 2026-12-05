// Shop stock. One job: pick which relics the shop shows this visit — 3
// random ones the player does not own yet.
import { TUNING } from './config.js';
import { shuffle } from './random.js';
import { unownedRelics } from './relicCatalog.js';

export function buildShop(state) {
  const pool = shuffle(state.rng, unownedRelics(state.player.relics));
  return pool.slice(0, TUNING.shopRelicsShown);
}
