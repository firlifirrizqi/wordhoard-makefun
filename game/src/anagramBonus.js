// Anagram / full-hand bonus. One job: recognise when a word uses every tile
// in the hand and say so.
import { TUNING } from './config.js';

export function isFullHand(tiles, handSize) {
  return tiles.length >= handSize;
}

export function fullHandLabel() {
  return `FULL HAND! +${TUNING.fullHandBonus} damage`;
}
