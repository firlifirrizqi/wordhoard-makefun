// Tiles. One job: build a tile object from a letter.
import { letterValue } from './letterValues.js';

let nextId = 1;

export function makeTile(letter) {
  return {
    id: nextId++,
    letter: letter.toUpperCase(),
    value: letterValue(letter),
    used: false,
  };
}

export function resetTileIds() {
  nextId = 1;
}
