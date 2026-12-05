// Act 2 — The Redacted Halls. One job: Act 2's theme, enemy pool and intro.
import { enemyPool, bossOf } from './enemyCatalog.js';

export const ACT_TWO = {
  act: 2,
  name: 'The Redacted Halls',
  tagline: 'Whole sentences are blacked out here.',
  tint: '#33507a',
  intro: 'The halls are white as fresh paper — and every word you speak is watched by the Censor.',
};

export function actTwoEnemies() {
  return enemyPool(2);
}

export function actTwoBoss() {
  return bossOf(2);
}
