// Letter draft between encounters. One job: offer 3 letters to add to the
// deck — common letters often, rare letters sometimes, so drafting is a real
// choice about what future hands look like.
import { pickWeighted, randInt } from './random.js';

const COMMON = 'AEIOULNRST'.split('');
const MID = 'BCDGMP'.split('');
const RARE = 'JQXZ'.split('');

function draftLetter(rng) {
  const tier = pickWeighted(rng, [['common', 55], ['mid', 30], ['rare', 15]]);
  const pool = tier === 'common' ? COMMON : tier === 'mid' ? MID : RARE;
  return pool[randInt(rng, 0, pool.length - 1)];
}

export function buildDraftOptions(rng) {
  const options = [];
  const seen = new Set();
  while (options.length < 3) {
    const letter = draftLetter(rng);
    if (seen.has(letter)) continue;
    seen.add(letter);
    const blurb = letter === 'Q' || letter === 'Z' || letter === 'X' || letter === 'J'
      ? 'Rare — hits for big damage.'
      : 'AEIOU'.includes(letter)
        ? 'A vowel — keeps hands playable.'
        : 'A steady worker letter.';
    options.push({ letter, blurb });
  }
  return options;
}
