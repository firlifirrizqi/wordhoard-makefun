// Shop screen controller. One job: buy relics by click or number key, and
// leave the shop with Enter.
import { W } from './config.js';
import { drawShop } from './shopRenderer.js';
import { buyRelic } from './relicShop.js';
import { leaveShop } from './shopFlow.js';
import { pointInRect } from './layout.js';
import { sfx } from './audio.js';
import { setMessage } from './state.js';

const CONTINUE = { x: W / 2 - 170, y: 566, w: 340, h: 60 };

function cardRect(i, n) {
  const cardW = 300;
  const gap = 36;
  const total = n * cardW + (n - 1) * gap;
  const x0 = (W - total) / 2;
  return { x: x0 + i * (cardW + gap), y: 200, w: cardW, h: 250 };
}

export function renderShop(ctx, state) {
  drawShop(ctx, state);
}

export function clickShop(state, x, y) {
  if (pointInRect(x, y, CONTINUE)) {
    sfx.click();
    leaveShop(state);
    return;
  }
  const n = (state.shop || []).length;
  for (let i = 0; i < n; i++) {
    if (pointInRect(x, y, cardRect(i, n))) {
      const relic = state.shop[i];
      const res = buyRelic(state, relic.id);
      if (res.ok) sfx.coin();
      else setMessage(state, 'Cannot buy', res.reason);
      return;
    }
  }
}

export function keyShop(state, key) {
  const idx = ['1', '2', '3'].indexOf(key);
  if (idx >= 0) {
    const relic = state.shop && state.shop[idx];
    if (relic) {
      const res = buyRelic(state, relic.id);
      if (res.ok) sfx.coin();
      else setMessage(state, 'Cannot buy', res.reason);
    }
    return;
  }
  if (key === 'Enter') {
    sfx.click();
    leaveShop(state);
  }
}
