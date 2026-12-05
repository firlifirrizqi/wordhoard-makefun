// Encounter director. One job: build one fight from act + encounter number —
// a random pool enemy, or the act boss on encounter 4 — and deal the hand.
import { enemyPool, bossOf } from './enemyCatalog.js';
import { pick } from './random.js';
import { nextIntent, bossIntent } from './enemyIntent.js';
import { dealHand } from './handManager.js';
import { logEvent, resetWord } from './state.js';

export function startEncounter(state) {
  const isBoss = state.encounter === 4;
  const def = isBoss ? bossOf(state.act) : pick(state.rng, enemyPool(state.act));
  state.enemy = {
    id: def.id,
    name: def.name,
    art: def.art,
    hp: def.hp,
    maxHp: def.hp,
    armor: 0,
    strike: def.strike,
    flavor: def.flavor,
    boss: !!def.boss,
    intent: null,
  };
  state.turn = 0;
  state.bannedLetter = null;
  state.hushed = false;
  state.player.thesaurusUsed = false;
  state.player.wardBlocked = false;
  resetWord(state);
  dealHand(state);
  state.enemy.intent = isBoss
    ? bossIntent(state.rng, state.enemy, 1)
    : nextIntent(state.rng, state.enemy, 1);
  logEvent(state, isBoss
    ? `BOSS — ${def.name} blocks the way!`
    : `${def.name} appears — ${def.flavor}`, 'info');
}
