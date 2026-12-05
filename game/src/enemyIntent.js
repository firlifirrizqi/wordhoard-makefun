// Enemy intent. One job: decide what the enemy will do next — and say it
// out loud, so every word the player casts is a decision against a known threat.
import { randInt, pickWeighted } from './random.js';

export function nextIntent(rng, enemy, turn) {
  const [lo, hi] = enemy.strike;
  const roll = pickWeighted(rng, [
    ['strike', 62],
    ['shield', 16],
    ['curse', 14],
    ['heal', 8],
  ]);
  if (roll === 'strike') {
    const value = randInt(rng, lo, hi);
    return { type: 'strike', value, label: `Strikes for ${value}` };
  }
  if (roll === 'shield') {
    const value = randInt(rng, 3, 6);
    return { type: 'shield', value, label: `Shields ${value}` };
  }
  if (roll === 'curse') {
    return { type: 'curse', value: 1, label: 'Steals a tile' };
  }
  const value = randInt(rng, 4, 7);
  return { type: 'heal', value, label: `Heals ${value}` };
}

// Bosses telegraph a special move every third turn.
export function bossIntent(rng, enemy, turn) {
  if (turn % 3 !== 0) return nextIntent(rng, enemy, turn);
  if (enemy.id === 'margin-fiend') {
    return { type: 'ink-splash', value: 2, label: 'Ink Splash — steals 2 tiles!' };
  }
  if (enemy.id === 'censor-queen') {
    return { type: 'redact', value: 1, label: 'Redact — bans a letter!' };
  }
  if (enemy.id === 'silent-editor') {
    return { type: 'hush', value: 1, label: 'Hush — your next word is halved!' };
  }
  return nextIntent(rng, enemy, turn);
}
