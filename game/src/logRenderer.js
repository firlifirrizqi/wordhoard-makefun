// Log renderer. One job: the event log panel — the last few things that
// happened, newest first, colour-coded.
import { COLORS, FONTS } from './config.js';
import { LOG_PANEL } from './layout.js';
import { drawPanel } from './backgroundArt.js';

const KIND_COLOR = { info: COLORS.ink, good: COLORS.green, bad: COLORS.red };

export function drawLog(ctx, state) {
  drawPanel(ctx, LOG_PANEL.x, LOG_PANEL.y, LOG_PANEL.w, LOG_PANEL.h);
  ctx.save();
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.bodyBold;
  ctx.textAlign = 'left';
  ctx.fillText('CHRONICLE', LOG_PANEL.x + 14, LOG_PANEL.y + 22);
  ctx.font = FONTS.small;
  let y = LOG_PANEL.y + 46;
  for (const entry of state.log.slice(0, 5)) {
    ctx.fillStyle = KIND_COLOR[entry.kind] || COLORS.ink;
    wrapText(ctx, entry.text, LOG_PANEL.x + 14, y, LOG_PANEL.w - 28, 17);
    y += 26;
  }
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineH;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}
