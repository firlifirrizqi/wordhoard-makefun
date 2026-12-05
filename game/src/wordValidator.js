// Word validation. One job: decide whether a spelled word may be cast, and
// say why not in words the player can read.
import { TUNING } from './config.js';
import { hasWord } from './lexicon.js';

export function validateWord(state, wordStr) {
  const word = wordStr.toUpperCase();
  if (word.length < TUNING.minWordLength) {
    return { ok: false, reason: `Too short — words need ${TUNING.minWordLength}+ letters.` };
  }
  if (word.length > TUNING.maxWordLength) {
    return { ok: false, reason: `Too long — at most ${TUNING.maxWordLength} letters.` };
  }
  if (state.bannedLetter && word.includes(state.bannedLetter)) {
    return { ok: false, reason: `The Censor Queen banned “${state.bannedLetter}” this fight!` };
  }
  if (!hasWord(word)) {
    return { ok: false, reason: `“${word}” is not in the lexicon — try another word.` };
  }
  return { ok: true, reason: '' };
}
