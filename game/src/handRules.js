// Hand rules. One job: what a legal hand looks like and what the player may
// do with it (add a tile, remove a tile, swap the whole hand).
import { TUNING } from './config.js';

export function canAddToWord(state, tile) {
  if (tile.used) return false;
  if (state.word.length >= TUNING.maxWordLength) return false;
  return true;
}

export function addTileToWord(state, tile) {
  if (!canAddToWord(state, tile)) return false;
  tile.used = true;
  state.word.push(tile);
  return true;
}

export function removeLastTile(state) {
  const tile = state.word.pop();
  if (tile) tile.used = false;
  return tile || null;
}

export function removeTileFromWord(state, tile) {
  const idx = state.word.indexOf(tile);
  if (idx < 0) return false;
  state.word.splice(idx, 1);
  tile.used = false;
  return true;
}
