// Word scoring: turn a spelled word into damage. One job: the damage math.
// Base = letter values + length bonus + rare bonus; combo multiplies; a full
// 7-tile hand adds a flat bonus; relics add their own notes on top.
import { TUNING } from './config.js';
import { letterValue } from './letterValues.js';
import { countRare, isVowel } from './rareLetters.js';
import { comboMultiplier } from './comboMeter.js';
import { applyRelicScore } from './relicEffects.js';

export function scoreWord(state, tiles) {
  const letters = tiles.map((t) => t.letter);
  const word = letters.join('');
  let base = 0;
  for (const ch of letters) base += letterValue(ch);
  const lengthBonus = Math.max(0, letters.length - 2) * TUNING.lengthBonusPerLetter;
  const rareCount = countRare(letters);
  const rareBonus = rareCount * TUNING.rareBonusPerLetter;
  base += lengthBonus + rareBonus;

  const notes = [];
  if (rareCount > 0) notes.push(`RARE ×${rareCount}`);
  if (letters.length >= 6) notes.push('LONG WORD');

  const mult = comboMultiplier(state.combo);
  let damage = Math.round(base * mult);
  if (mult > 1) notes.push(`COMBO ×${mult.toFixed(1)}`);

  if (tiles.length >= TUNING.handSize) {
    damage += TUNING.fullHandBonus;
    notes.push(`FULL HAND +${TUNING.fullHandBonus}`);
  }

  const relic = applyRelicScore(state, word, tiles, damage);
  damage = relic.damage;
  notes.push(...relic.notes);

  // The Silent Editor's hush halves the next word, once.
  if (state.hushed) {
    damage = Math.max(1, Math.floor(damage / 2));
    notes.push('HUSHED — half damage');
    state.hushed = false;
  }

  return { word, damage, base, mult, notes, vowelCount: letters.filter(isVowel).length };
}
