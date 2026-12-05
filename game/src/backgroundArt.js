// Background art. One job: the parchment page every screen sits on —
// inked corners, faint ruled lines, a vignette, and the act tint.
import { W, H, COLORS } from './config.js';

export function drawBackground(ctx, tint = null) {
  ctx.fillStyle = COLORS.parchment;
  ctx.fillRect(0, 0, W, H);
  // Faint ruled lines, like notebook paper.
  ctx.strokeStyle = 'rgba(36,28,18,0.06)';
  ctx.lineWidth = 1;
  for (let y = 40; y < H; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // Act tint wash at the top.
  if (tint) {
    ctx.fillStyle = tint;
    ctx.globalAlpha = 0.08;
    ctx.fillRect(0, 0, W, 120);
    ctx.globalAlpha = 1;
  }
  // Inked corner flourishes.
  ctx.strokeStyle = COLORS.ink;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 3;
  const c = 26;
  const corners = [
    [20, 20, 1, 1], [W - 20, 20, -1, 1], [20, H - 20, 1, -1], [W - 20, H - 20, -1, -1],
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + sx * c, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * c);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Vignette.
  const grad = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.85);
  grad.addColorStop(0, 'rgba(36,28,18,0)');
  grad.addColorStop(1, 'rgba(36,28,18,0.16)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}

// A framed panel with a soft shadow.
export function drawPanel(ctx, x, y, w, h, fill = COLORS.panel) {
  ctx.save();
  ctx.shadowColor = COLORS.shadow;
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = COLORS.ink;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 12);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
