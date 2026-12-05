// Shared battle-screen geometry. One job: every rect the renderers draw and
// the click handlers test, so drawing and hit-testing can never drift apart.
import { W } from './config.js';

export const TOPBAR_H = 60;
export const COMBO_ROW_Y = 68;
export const ENEMY_ZONE = { x: 90, y: 116, w: 1100, h: 200 };
export const ENEMY_ART = { x: 110, y: 128, w: 300, h: 176 };
export const ENEMY_INFO = { x: 440, y: 128, w: 440, h: 176 };
export const LOG_PANEL = { x: 910, y: 128, w: 280, h: 176 };
export const WORD_BAR = { x: 90, y: 336, w: 1100, h: 84 };
export const CAST_BUTTON = { x: 1010, y: 348, w: 168, h: 60 };
export const WORD_TILES_X0 = 330;
export const WORD_TILE_SIZE = 56;
export const WORD_TILE_GAP = 8;
export const HAND_Y = 452;
export const HAND_TILE_SIZE = 78;
export const HAND_TILE_GAP = 10;
export const HINT_BUTTON = { x: 90, y: 560, w: 150, h: 44 };
export const SWAP_BUTTON = { x: 256, y: 560, w: 190, h: 44 };
export const FOOTER_Y = 660;

// Hand tile rect for slot i of n tiles, centred on the canvas.
export function handTileRect(i, n) {
  const total = n * HAND_TILE_SIZE + (n - 1) * HAND_TILE_GAP;
  const x0 = (W - total) / 2;
  return {
    x: x0 + i * (HAND_TILE_SIZE + HAND_TILE_GAP),
    y: HAND_Y,
    w: HAND_TILE_SIZE,
    h: HAND_TILE_SIZE,
  };
}

// Word-bar tile rect for slot i of n tiles, left-aligned from WORD_TILES_X0.
export function wordTileRect(i) {
  return {
    x: WORD_TILES_X0 + i * (WORD_TILE_SIZE + WORD_TILE_GAP),
    y: WORD_BAR.y + 14,
    w: WORD_TILE_SIZE,
    h: WORD_TILE_SIZE,
  };
}

export function pointInRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

// Act/encounter progress pips, centred in the top bar.
export function actPipRect(act, encounter) {
  const total = 12;
  const idx = (act - 1) * 4 + (encounter - 1);
  const w = 16;
  const gap = 6;
  const totalW = total * w + (total - 1) * gap;
  const x0 = (W - totalW) / 2;
  return { x: x0 + idx * (w + gap), y: 22, w, h: 16, idx };
}
