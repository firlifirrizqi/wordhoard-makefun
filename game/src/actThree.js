// Act 3 — The Silent Study. One job: Act 3's theme, enemy pool and intro.
import { enemyPool, bossOf } from './enemyCatalog.js';

export const ACT_THREE = {
  act: 3,
  name: 'The Silent Study',
  tagline: 'The Editor waits at the last desk.',
  tint: '#5a3a6e',
  intro: 'No sound at all. The Last Dictionary sits on the desk — and the Silent Editor sits behind it.',
};

export function actThreeEnemies() {
  return enemyPool(3);
}

export function actThreeBoss() {
  return bossOf(3);
}
