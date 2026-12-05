// Vowel rules. One job: vowel helpers for the hand economy and relics.
import { isVowel } from './rareLetters.js';

export function countVowels(letters) {
  let n = 0;
  for (const ch of letters) if (isVowel(ch)) n++;
  return n;
}

export function hasVowel(letters) {
  return letters.some(isVowel);
}

// A hand with no vowel is nearly unplayable — the dealer avoids it.
export function handIsStarved(letters) {
  return !hasVowel(letters);
}
