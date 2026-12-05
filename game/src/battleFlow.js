// Battle flow. One job: casting a word — validate, score, damage the enemy,
// pay the player, run the enemy's turn, and decide win/lose.
import { validateWord } from './wordValidator.js';
import { scoreWord } from './wordScorer.js';
import { bumpCombo, resetCombo } from './comboMeter.js';
import { discardWordTiles, refillHand } from './handManager.js';
import { resetWord, logEvent, setMessage } from './state.js';
import { applyEnemyIntent } from './enemyAi.js';
import { nextIntent, bossIntent } from './enemyIntent.js';
import { wordCoins, encounterWinCoins } from './coinPurse.js';
import { recordBestWord } from './bestWordsLog.js';
import { pushWordLog } from './wordLog.js';
import { nextStepAfterWin } from './campaignMap.js';
import { buildDraftOptions } from './letterDraft.js';
import { buildShop } from './shopCatalog.js';

export function castWord(state) {
  if (state.word.length === 0) return;
  const wordStr = state.word.map((t) => t.letter).join('');
  const check = validateWord(state, wordStr);
  if (!check.ok) {
    state.stats.invalidWords += 1;
    resetCombo(state);
    logEvent(state, check.reason, 'bad');
    setMessage(state, 'Not a word', check.reason);
    resetWord(state);
    return { ok: false, reason: check.reason };
  }

  const result = scoreWord(state, state.word);
  bumpCombo(state);
  state.stats.wordsCast += 1;
  state.stats.totalDamage += result.damage;
  recordBestWord(state, result.word, result.damage);
  if (state.word.length >= 7) state.stats.fullHands += 1;

  // Armor soaks damage first.
  let dealt = result.damage;
  if (state.enemy.armor > 0) {
    const soaked = Math.min(state.enemy.armor, dealt);
    state.enemy.armor -= soaked;
    dealt -= soaked;
    if (soaked > 0) result.notes.push(`ARMOR soaks ${soaked}`);
  }
  state.enemy.hp = Math.max(0, state.enemy.hp - dealt);

  const coins = wordCoins(state, result.word.length);
  pushWordLog(state, result.word, result.damage);
  logEvent(state, `${result.word} — ${result.damage} damage! (+${coins} coins)`, 'good');
  setMessage(state, `${result.word} — ${result.damage} damage!`, result.notes.join(' · '));

  discardWordTiles(state, state.word);
  state.word = [];
  refillHand(state);

  if (state.enemy.hp <= 0) {
    winEncounter(state);
    return { ok: true, result, won: true };
  }
  enemyTurn(state);
  return { ok: true, result, won: false };
}

export function enemyTurn(state) {
  state.turn += 1;
  applyEnemyIntent(state);
  refillHand(state);
  if (state.player.hp <= 0) {
    state.screen = 'gameover';
    state.result = 'lost';
    logEvent(state, 'Your ink runs dry — the Lexicon keeps its secrets.', 'bad');
    return;
  }
  const isBoss = state.enemy.boss;
  state.enemy.intent = isBoss
    ? bossIntent(state.rng, state.enemy, state.turn + 1)
    : nextIntent(state.rng, state.enemy, state.turn + 1);
}

function winEncounter(state) {
  state.stats.encountersWon += 1;
  const coins = encounterWinCoins(state);
  logEvent(state, `${state.enemy.name} defeated! +${coins} coins.`, 'good');
  const step = nextStepAfterWin(state);
  if (step === 'draft') {
    state.draft = buildDraftOptions(state.rng);
    state.screen = 'draft';
  } else if (step === 'shop') {
    state.shop = buildShop(state);
    state.screen = 'shop';
  } else {
    state.screen = 'debrief';
    state.result = 'won';
  }
}
