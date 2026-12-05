// Enemy AI: carry out the telegraphed intent. One job: apply one enemy turn
// to the run state and return the log line for it.
import { randInt, pick } from './random.js';
import { logEvent } from './state.js';
import { drawTiles, ensurePlayableHand } from './handManager.js';

export function applyEnemyIntent(state) {
  const enemy = state.enemy;
  if (!enemy || !enemy.intent) return;
  const intent = enemy.intent;
  const name = enemy.name;

  if (intent.type === 'strike') {
    let dmg = intent.value;
    if (state.player.relics.includes('ward-ink') && !state.player.wardBlocked) {
      const blocked = Math.min(6, dmg);
      dmg -= blocked;
      state.player.wardBlocked = true;
      logEvent(state, `Ward-Ink blocks ${blocked} damage!`, 'good');
    }
    state.player.hp = Math.max(0, state.player.hp - dmg);
    logEvent(state, `${name} strikes for ${dmg}.`, 'bad');
  } else if (intent.type === 'shield') {
    enemy.armor = (enemy.armor || 0) + intent.value;
    logEvent(state, `${name} shields ${intent.value}.`, 'bad');
  } else if (intent.type === 'curse') {
    stealTiles(state, 1);
    logEvent(state, `${name} steals a tile from your hand!`, 'bad');
  } else if (intent.type === 'heal') {
    enemy.hp = Math.min(enemy.maxHp, enemy.hp + intent.value);
    logEvent(state, `${name} heals ${intent.value}.`, 'bad');
  } else if (intent.type === 'ink-splash') {
    stealTiles(state, 2);
    logEvent(state, `${name} splashes ink — 2 tiles stolen!`, 'bad');
  } else if (intent.type === 'redact') {
    const letters = 'AEIOUBCDFGHJKLMNPQRSTVWXYZ'.split('');
    state.bannedLetter = pick(state.rng, letters);
    logEvent(state, `${name} bans the letter “${state.bannedLetter}”!`, 'bad');
  } else if (intent.type === 'hush') {
    state.hushed = true;
    logEvent(state, `${name} hushes you — next word deals half damage!`, 'bad');
  }
}

function stealTiles(state, n) {
  for (let i = 0; i < n; i++) {
    if (state.hand.length === 0) break;
    const idx = randInt(state.rng, 0, state.hand.length - 1);
    const [tile] = state.hand.splice(idx, 1);
    state.player.discard.push(tile.letter);
  }
  // Replacements arrive with the next refill.
  state.hand.push(...drawTiles(state, n));
  ensurePlayableHand(state);
}
