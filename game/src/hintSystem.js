// Hint system. One job: find one word the player can spell from the hand —
// the longest one, so the hint is worth its coins.
import { lexiconByLength, lexiconSize } from './lexicon.js';

// Can `word` be spelled from these tiles (each tile once)?
// Lexicon words are lowercase, tiles are uppercase — compare uppercased.
function spellable(word, tiles) {
  const pool = tiles.map((t) => t.letter);
  for (const ch of word.toUpperCase()) {
    const i = pool.indexOf(ch);
    if (i < 0) return false;
    pool.splice(i, 1);
  }
  return true;
}

export function findHintWord(state) {
  const tiles = state.hand.filter((t) => !t.used);
  if (tiles.length < 3) return null;
  // Try longest first: check every lexicon word of length 7..3 against the hand.
  // The lexicon is a few thousand words, so a bounded scan is fast.
  const byLen = lexiconByLength();
  const candidates = [];
  for (let len = Math.min(7, tiles.length); len >= 3; len--) {
    for (const word of byLen[len] || []) {
      if (spellable(word, tiles)) candidates.push(word);
    }
    if (candidates.length > 0) break;
  }
  if (candidates.length === 0) return null;
  // Prefer the highest-value candidate.
  candidates.sort((a, b) => b.length - a.length);
  return candidates[0];
}

export function hintCost(state) {
  return state.player.relics.includes('lexicon-lens') ? 0 : 2;
}

// Can any lexicon word be spelled from these tiles at all? The dealer uses
// this to guarantee a playable hand — an unspellable hand soft-locks the
// player, since only casting draws new tiles.
export function canSpellAny(tiles) {
  if (lexiconSize() === 0) return true; // Lexicon not loaded: assume playable.
  const free = tiles.filter((t) => !t.used);
  if (free.length < 3) return false;
  const byLen = lexiconByLength();
  for (let len = Math.min(7, free.length); len >= 3; len--) {
    for (const word of byLen[len] || []) {
      if (spellable(word, free)) return true;
    }
  }
  return false;
}
