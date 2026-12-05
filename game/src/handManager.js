// Hand management. One job: draw tiles from the deck, refill after a cast,
// and reshuffle the discard pile when the deck runs dry.
import { TUNING } from './config.js';
import { shuffle } from './random.js';
import { makeTile } from './tileFactory.js';
import { letterValue } from './letterValues.js';
import { handIsStarved } from './vowelRules.js';
import { canSpellAny } from './hintSystem.js';

export function drawTiles(state, n) {
  const drawn = [];
  for (let i = 0; i < n; i++) {
    if (state.player.deck.length === 0) {
      if (state.player.discard.length === 0) break;
      state.player.deck = shuffle(state.rng, state.player.discard);
      state.player.discard = [];
    }
    const letter = state.player.deck.pop();
    drawn.push(makeTile(letter));
  }
  return drawn;
}

export function dealHand(state) {
  // The old hand returns to the discard pile first — replacing the array
  // without recycling it silently deletes 7 letters from the deck.
  for (const tile of state.hand) state.player.discard.push(tile.letter);
  state.hand = drawTiles(state, handSize(state));
  // Never deal a hand with no vowel — redraw once if starved.
  if (handIsStarved(state.hand.map((t) => t.letter))) {
    state.player.deck.push(...state.hand.map((t) => t.letter));
    state.player.deck = shuffle(state.rng, state.player.deck);
    state.hand = drawTiles(state, handSize(state));
  }
  ensurePlayableHand(state);
}

export function refillHand(state) {
  const missing = handSize(state) - state.hand.length;
  if (missing > 0) state.hand.push(...drawTiles(state, missing));
  ensurePlayableHand(state);
}

// Guarantee the hand can spell at least one word. A hand that spells
// nothing soft-locks the player (only casting draws new tiles), so redraw
// up to 3 times; as a last resort the first three tiles become C-A-T.
export function ensurePlayableHand(state) {
  if (state.hand.length < 3) return;
  if (canSpellAny(state.hand)) return;
  for (let attempt = 0; attempt < 3; attempt++) {
    for (const tile of state.hand) state.player.discard.push(tile.letter);
    state.hand = drawTiles(state, handSize(state));
    if (state.hand.length < 3) return;
    if (canSpellAny(state.hand)) return;
  }
  const fallback = ['C', 'A', 'T'];
  for (let i = 0; i < 3 && i < state.hand.length; i++) {
    state.player.discard.push(state.hand[i].letter);
    state.hand[i].letter = fallback[i];
    state.hand[i].value = letterValue(fallback[i]);
  }
}

export function handSize(state) {
  return TUNING.handSize + (state.player.handBonus || 0);
}

// Move the cast word's tiles to the discard pile.
export function discardWordTiles(state, tiles) {
  for (const tile of tiles) {
    state.player.discard.push(tile.letter);
    const idx = state.hand.indexOf(tile);
    if (idx >= 0) state.hand.splice(idx, 1);
  }
}
