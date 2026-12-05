// Rare letters: the hard hitters. One job: which letters count as rare and
// what bonus each rare letter earns.
import { TUNING } from './config.js';

export const RARE_LETTERS = new Set(['J', 'Q', 'X', 'Z', 'K']);
export const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export function isRare(ch) {
  return RARE_LETTERS.has(ch.toUpperCase());
}

export function isVowel(ch) {
  return VOWELS.has(ch.toUpperCase());
}

export function countRare(letters) {
  let n = 0;
  for (const ch of letters) if (isRare(ch)) n++;
  return n;
}

export function rareBonus(letters) {
  return countRare(letters) * TUNING.rareBonusPerLetter;
}
