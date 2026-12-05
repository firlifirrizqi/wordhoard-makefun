// Coin purse. One job: earning and spending coins, with the Gilded Page
// bonus applied in exactly one place.
import { TUNING } from './config.js';
import { coinGain } from './relicEffects.js';

export function earnCoins(state, base, why) {
  const amount = coinGain(state, base);
  state.player.coins += amount;
  state.stats.coinsEarned += amount;
  return amount;
}

export function encounterWinCoins(state) {
  const isBoss = state.encounter === TUNING.encountersPerAct;
  const base = isBoss
    ? TUNING.bossWinCoins
    : TUNING.encounterWinCoins + state.act * 4;
  return earnCoins(state, base, 'win');
}

export function wordCoins(state, wordLength) {
  const base = TUNING.coinsPerWord + Math.max(0, wordLength - 3) * TUNING.coinsPerExtraLetter;
  return earnCoins(state, base, 'word');
}
