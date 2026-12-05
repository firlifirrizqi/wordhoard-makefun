// HUD renderer. One job: the top bar — title, act pips, coins, player HP,
// combo meter, and owned relic icons.
import { W, COLORS, FONTS, TUNING } from './config.js';
import { TOPBAR_H, actPipRect } from './layout.js';
import { comboMultiplier } from './comboMeter.js';
import { relicNames } from './relicEffects.js';
import { campaignLabel } from './campaignMap.js';

export function drawHud(ctx, state) {
  ctx.save();
  ctx.fillStyle = COLORS.ink;
  ctx.fillRect(0, 0, W, TOPBAR_H);
  ctx.fillStyle = COLORS.goldBright;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('WORDHOARD', 18, TOPBAR_H / 2 + 1);
  ctx.fillStyle = '#f3e9d2';
  ctx.font = FONTS.bodyBold;
  ctx.textAlign = 'center';
  ctx.fillText(campaignLabel(state), W / 2, 18);

  // Act/encounter pips.
  for (let act = 1; act <= 3; act++) {
    for (let enc = 1; enc <= 4; enc++) {
      const r = actPipRect(act, enc);
      const done = (act - 1) * 4 + enc <= (state.act - 1) * 4 + state.encounter;
      const isBoss = enc === 4;
      ctx.fillStyle = done ? COLORS.goldBright : 'rgba(243,233,210,0.25)';
      ctx.beginPath();
      if (isBoss) {
        ctx.moveTo(r.x + r.w / 2, r.y);
        ctx.lineTo(r.x + r.w, r.y + r.h);
        ctx.lineTo(r.x, r.y + r.h);
        ctx.closePath();
      } else {
        ctx.arc(r.x + r.w / 2, r.y + r.h / 2, r.w / 2, 0, Math.PI * 2);
      }
      ctx.fill();
    }
  }

  // Player HP bar.
  ctx.textAlign = 'right';
  ctx.fillStyle = '#f3e9d2';
  ctx.font = FONTS.bodyBold;
  ctx.fillText(`♥ ${state.player.hp}/${state.player.maxHp}`, W - 250, 20);
  ctx.fillStyle = '#5a4630';
  ctx.fillRect(W - 240, 30, 130, 12);
  ctx.fillStyle = COLORS.greenBright;
  ctx.fillRect(W - 240, 30, 130 * (state.player.hp / state.player.maxHp), 12);
  ctx.fillStyle = COLORS.goldBright;
  ctx.fillText(`◉ ${state.player.coins} coins`, W - 18, 20);
  ctx.fillStyle = '#f3e9d2';
  ctx.font = FONTS.small;
  ctx.fillText(`Deck ${state.player.deck.length} · Discard ${state.player.discard.length}`, W - 18, 44);
  ctx.restore();

  // Combo meter + relics row, under the bar.
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = FONTS.bodyBold;
  if (state.combo > 0) {
    ctx.fillStyle = COLORS.red;
    ctx.fillText(`COMBO ×${comboMultiplier(state.combo).toFixed(1)}  (${state.combo} in a row)`, 90, 92);
  } else {
    ctx.fillStyle = COLORS.inkSoft;
    ctx.fillText('COMBO ×1.0 — cast valid words in a row to raise it', 90, 92);
  }
  const relics = relicNames(state);
  let rx = W - 90;
  ctx.textAlign = 'right';
  for (let i = relics.length - 1; i >= 0; i--) {
    const relic = relics[i];
    ctx.fillStyle = COLORS.gold;
    ctx.beginPath();
    ctx.arc(rx - 12, 86, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = COLORS.ink;
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(relic.icon, rx - 12, 91);
    rx -= 36;
  }
  if (relics.length > 0) {
    ctx.fillStyle = COLORS.inkSoft;
    ctx.font = FONTS.small;
    ctx.textAlign = 'right';
    ctx.fillText('Relics:', rx - 4, 91);
  }
  if (state.bannedLetter) {
    ctx.fillStyle = COLORS.red;
    ctx.font = FONTS.bodyBold;
    ctx.textAlign = 'center';
    ctx.fillText(`⚠ Letter “${state.bannedLetter}” is BANNED this fight!`, W / 2, 92);
  }
  ctx.restore();
}
