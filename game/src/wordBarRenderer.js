// Word-bar renderer. One job: the current word, its damage preview, and
// the CAST button — the middle of the battle screen.
import { COLORS, FONTS } from './config.js';
import { WORD_BAR, CAST_BUTTON, wordTileRect, pointInRect } from './layout.js';
import { drawPanel, roundRect } from './backgroundArt.js';
import { drawTile } from './tileRenderer.js';
import { scoreWord } from './wordScorer.js';

export function drawWordBar(ctx, state, hover) {
  drawPanel(ctx, WORD_BAR.x, WORD_BAR.y, WORD_BAR.w, WORD_BAR.h);
  ctx.save();
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.bodyBold;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('YOUR WORD', WORD_BAR.x + 18, WORD_BAR.y + 24);
  ctx.font = FONTS.small;
  ctx.fillStyle = COLORS.ink;
  ctx.fillText('Click tiles or type · Enter = cast', WORD_BAR.x + 18, WORD_BAR.y + 60);

  const n = state.word.length;
  if (n === 0) {
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillStyle = 'rgba(36,28,18,0.45)';
    ctx.textAlign = 'center';
    ctx.fillText('Spell a word…', 640, WORD_BAR.y + 46);
  } else {
    state.word.forEach((tile, i) => {
      const r = wordTileRect(i);
      drawTile(ctx, tile, r.x, r.y, r.w, { lifted: true });
    });
    // Damage preview.
    const preview = scoreWord(state, state.word);
    ctx.font = FONTS.heading;
    ctx.fillStyle = COLORS.red;
    ctx.textAlign = 'left';
    ctx.fillText(`≈ ${preview.damage} dmg`, 700, WORD_BAR.y + 46);
    if (preview.notes.length > 0) {
      // Truncate the notes to the space before the CAST button.
      const notes = preview.notes.join(' · ');
      let shown = notes;
      ctx.font = FONTS.small;
      while (shown.length > 0 && ctx.measureText(`${shown}…`).width > 280) {
        shown = shown.slice(0, -1);
      }
      if (shown.length < notes.length) shown += '…';
      ctx.fillStyle = COLORS.inkSoft;
      ctx.fillText(shown, 700, WORD_BAR.y + 68);
    }
  }

  // CAST button.
  const hov = hover && pointInRect(hover.x, hover.y, CAST_BUTTON);
  ctx.fillStyle = n === 0 ? '#b8ab8d' : hov ? COLORS.redSoft : COLORS.red;
  roundRect(ctx, CAST_BUTTON.x, CAST_BUTTON.y, CAST_BUTTON.w, CAST_BUTTON.h, 10);
  ctx.fill();
  ctx.fillStyle = '#fbf6e9';
  ctx.font = FONTS.button;
  ctx.textAlign = 'center';
  ctx.fillText('CAST ⏎', CAST_BUTTON.x + CAST_BUTTON.w / 2, CAST_BUTTON.y + 38);
  ctx.restore();
}
