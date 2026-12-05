// Act 1 — The Ink Cellar. One job: Act 1's theme, enemy pool and intro text.
import { enemyPool, bossOf } from './enemyCatalog.js';

export const ACT_ONE = {
  act: 1,
  name: 'The Ink Cellar',
  tagline: 'Goblins chew the loose letters down here.',
  tint: '#2e4a3a',
  intro: 'You push open the cellar door. Ink drips from the ceiling, and something small giggles in the dark.',
};

export function actOneEnemies() {
  return enemyPool(1);
}

export function actOneBoss() {
  return bossOf(1);
}
