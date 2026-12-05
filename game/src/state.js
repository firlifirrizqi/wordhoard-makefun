// Run state for WORDHOARD. One job: create and reset the mutable game state.
// Renderers read it, flow modules mutate it, nothing else owns game data.
import { TUNING } from './config.js';
import { makeRng } from './random.js';
import { startingDeck } from './deckBuilder.js';

export function createRun(seed) {
  const rng = makeRng(seed);
  return {
    screen: 'title',
    seed,
    rng,
    act: 1,
    encounter: 1,
    turn: 0,
    player: {
      hp: TUNING.playerMaxHp,
      maxHp: TUNING.playerMaxHp,
      coins: 0,
      deck: startingDeck(),
      discard: [],
      relics: [],
      thesaurusUsed: false,
      wardBlocked: false,
    },
    enemy: null,
    hand: [],
    word: [],
    combo: 0,
    comboBest: 0,
    bannedLetter: null,
    log: [],
    draft: null,
    shop: null,
    message: null,
    stats: {
      wordsCast: 0,
      bestWord: '',
      bestDamage: 0,
      totalDamage: 0,
      encountersWon: 0,
      coinsEarned: 0,
      relicsBought: 0,
      hintsUsed: 0,
      invalidWords: 0,
      fullHands: 0,
    },
    result: null,
    muted: false,
    best: null,
  };
}

export function resetWord(state) {
  for (const tile of state.word) tile.used = false;
  state.word = [];
}

export function logEvent(state, text, kind = 'info') {
  state.log.unshift({ text, kind });
  if (state.log.length > 5) state.log.length = 5;
}

export function setMessage(state, text, sub = '') {
  state.message = { text, sub };
}

export function clearMessage(state) {
  state.message = null;
}
