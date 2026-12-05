// Boss fights. One job: what makes each act boss different from a normal
// foe — its special move and the reward for beating it.
import { bossOf } from './enemyCatalog.js';

export const BOSS_SPECIALS = {
  'margin-fiend': {
    name: 'Ink Splash',
    desc: 'Every 3rd turn, steals 2 tiles from your hand.',
  },
  'censor-queen': {
    name: 'Redact',
    desc: 'Every 3rd turn, bans one letter for the whole fight.',
  },
  'silent-editor': {
    name: 'Hush',
    desc: 'Every 3rd turn, your next word deals half damage.',
  },
};

export function bossSpecial(id) {
  return BOSS_SPECIALS[id] || null;
}

export function bossReward(act) {
  return act === 3 ? 'The Last Dictionary' : `${15 + act * 5} coins`;
}

export function describeBoss(act) {
  const boss = bossOf(act);
  const special = bossSpecial(boss.id);
  return { boss, special };
}
