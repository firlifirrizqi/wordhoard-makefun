// Battle screen controller. One job: every click and keypress of a fight —
// build the word, cast it, hint, swap, and the feedback that follows.
import { drawBattle } from './boardRenderer.js';
import { castWord } from './battleFlow.js';
import {
  CAST_BUTTON, HINT_BUTTON, SWAP_BUTTON, ENEMY_ART, handTileRect, wordTileRect, pointInRect,
} from './layout.js';
import { addTileToWord, removeLastTile, removeTileFromWord } from './handRules.js';
import { resetWord, setMessage, logEvent } from './state.js';
import { findHintWord, hintCost } from './hintSystem.js';
import { dealHand } from './handManager.js';
import { sfx } from './audio.js';
import { showBanner } from './bannerRenderer.js';
import { spawnHitParticles } from './particles.js';
import { addFloat } from './floatingText.js';

export function renderBattle(ctx, state, ui, t) {
  drawBattle(ctx, state, ui, t);
}

function doCast(state, ui) {
  if (state.word.length === 0) return;
  const before = state.enemy.hp;
  const res = castWord(state);
  if (!res.ok) {
    sfx.invalid();
    return;
  }
  sfx.cast();
  sfx.hit();
  spawnHitParticles(ui, ENEMY_ART.x + 150, ENEMY_ART.y + 95, '#a33327', 16);
  const dealt = before - state.enemy.hp;
  if (dealt > 0) addFloat(ui, ENEMY_ART.x + 150, ENEMY_ART.y + 40, `-${dealt}`, '#a33327', 32);
  if (res.result) showBanner(ui, `${res.result.word} — ${res.result.damage} damage!`, res.result.notes.join(' · '));
  if (res.won) sfx.win();
}

function doHint(state) {
  const cost = hintCost(state);
  if (state.player.coins < cost) {
    setMessage(state, 'Not enough coins', `A hint costs ${cost} coins.`);
    return;
  }
  const word = findHintWord(state);
  if (!word) {
    setMessage(state, 'No word found', 'This hand spells nothing — swap it with T (Thesaurus).');
    return;
  }
  state.player.coins -= cost;
  state.stats.hintsUsed += 1;
  setMessage(state, `Hint: try “${word.toUpperCase()}”`, cost === 0 ? 'Lexicon Lens — free!' : `−${cost} coins`);
  logEvent(state, `Hint: “${word.toUpperCase()}” can be spelled.`, 'info');
  sfx.coin();
}

function doSwap(state) {
  if (!state.player.relics.includes('thesaurus')) {
    setMessage(state, 'No Thesaurus', 'Buy the Thesaurus relic to swap your hand.');
    return;
  }
  if (state.player.thesaurusUsed) {
    setMessage(state, 'Thesaurus spent', 'One swap per fight.');
    return;
  }
  state.player.thesaurusUsed = true;
  resetWord(state);
  for (const tile of state.hand) state.player.discard.push(tile.letter);
  state.hand = [];
  dealHand(state);
  logEvent(state, 'Thesaurus! A fresh hand is dealt.', 'good');
  sfx.draft();
}

export function clickBattle(state, x, y, ui) {
  if (pointInRect(x, y, CAST_BUTTON)) { doCast(state, ui); return; }
  if (pointInRect(x, y, HINT_BUTTON)) { doHint(state); return; }
  if (pointInRect(x, y, SWAP_BUTTON)) { doSwap(state); return; }
  // Word-bar tiles: click to remove.
  for (let i = 0; i < state.word.length; i++) {
    if (pointInRect(x, y, wordTileRect(i))) {
      removeTileFromWord(state, state.word[i]);
      sfx.tile();
      return;
    }
  }
  // Hand tiles: click to add.
  for (let i = 0; i < state.hand.length; i++) {
    if (pointInRect(x, y, handTileRect(i, state.hand.length))) {
      const tile = state.hand[i];
      if (addTileToWord(state, tile)) sfx.tile();
      return;
    }
  }
}

export function keyBattle(state, key, ui) {
  if (key === 'Enter') { doCast(state, ui); return; }
  if (key === 'Backspace') {
    if (removeLastTile(state)) sfx.tile();
    return;
  }
  if (/^[a-zA-Z]$/.test(key)) {
    const letter = key.toUpperCase();
    // A letter key spells first when the hand holds that tile — H and T are
    // common letters, so they only act as shortcuts when no such tile exists.
    const tile = state.hand.find((t) => !t.used && t.letter === letter);
    if (tile && addTileToWord(state, tile)) {
      sfx.tile();
      return;
    }
    if (key === 'h' || key === 'H') { doHint(state); return; }
    if (key === 't' || key === 'T') { doSwap(state); return; }
  }
}
