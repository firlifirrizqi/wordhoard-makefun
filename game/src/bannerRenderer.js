// Banner. One job: the big centre message after a cast ("QUARTZ — 24
// damage!") that fades on its own.
import { W, COLORS, FONTS } from './config.js';

export function showBanner(ui, text, sub = '') {
  ui.banner = { text, sub, age: 0, life: 1.6 };
}

export function updateBanner(ui, dt) {
  if (ui.banner) {
    ui.banner.age += dt;
    if (ui.banner.age > ui.banner.life) ui.banner = null;
  }
}

export function drawBanner(ctx, ui) {
  if (!ui.banner) return;
  const b = ui.banner;
  const alpha = b.age < 0.2 ? b.age / 0.2 : b.age > b.life - 0.4 ? (b.life - b.age) / 0.4 : 1;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.textAlign = 'center';
  ctx.font = FONTS.heading;
  ctx.lineWidth = 6;
  ctx.strokeStyle = COLORS.parchment;
  ctx.strokeText(b.text, W / 2, 250);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText(b.text, W / 2, 250);
  if (b.sub) {
    ctx.font = FONTS.bodyBold;
    ctx.fillStyle = COLORS.red;
    ctx.fillText(b.sub, W / 2, 282);
  }
  ctx.restore();
}
