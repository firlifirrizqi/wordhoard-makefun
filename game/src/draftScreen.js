// Draft screen controller. One job: turn a card click or number key into a
// draft pick.
import { W } from './config.js';
import { drawDraft } from './draftRenderer.js';
import { pickDraft } from './draftFlow.js';
import { pointInRect } from './layout.js';
import { sfx } from './audio.js';

function cardRect(i, n) {
  const cardW = 260;
  const gap = 40;
  const total = n * cardW + (n - 1) * gap;
  const x0 = (W - total) / 2;
  return { x: x0 + i * (cardW + gap), y: 200, w: cardW, h: 260 };
}

export function renderDraft(ctx, state) {
  drawDraft(ctx, state);
}

export function clickDraft(state, x, y) {
  const n = (state.draft || []).length;
  for (let i = 0; i < n; i++) {
    if (pointInRect(x, y, cardRect(i, n))) {
      if (pickDraft(state, i)) sfx.draft();
      return;
    }
  }
}

export function keyDraft(state, key) {
  const idx = ['1', '2', '3'].indexOf(key);
  if (idx >= 0 && pickDraft(state, idx)) sfx.draft();
}
