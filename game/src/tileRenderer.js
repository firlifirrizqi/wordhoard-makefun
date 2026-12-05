// Tile renderer. One job: draw one letter tile — face, letter, value,
// rare-letter gold rim, used-state dimming.
import { COLORS, FONTS } from './config.js';
import { isRare } from './rareLetters.js';
import { roundRect } from './backgroundArt.js';

export function drawTile(ctx, tile, x, y, size, opts = {}) {
  const rare = isRare(tile.letter);
  ctx.save();
  if (opts.lifted) {
    ctx.translate(0, -6);
    ctx.shadowColor = COLORS.shadow;
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
  }
  ctx.fillStyle = tile.used ? COLORS.tileUsed : COLORS.tile;
  roundRect(ctx, x, y, size, size, 10);
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = rare ? COLORS.gold : COLORS.ink;
  ctx.lineWidth = rare ? 4 : 2;
  ctx.globalAlpha = tile.used ? 0.45 : 1;
  roundRect(ctx, x, y, size, size, 10);
  ctx.stroke();
  ctx.fillStyle = rare ? '#7a5c00' : COLORS.ink;
  ctx.font = FONTS.tile;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tile.letter, x + size / 2, y + size / 2 - 2);
  ctx.font = FONTS.tileValue;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(String(tile.value), x + size - 7, y + size - 5);
  ctx.restore();
}
