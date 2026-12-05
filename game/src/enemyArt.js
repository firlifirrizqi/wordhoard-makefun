// Enemy art. One job: draw each foe as a flat ink creature — no images,
// no files, just canvas shapes, so every enemy is original and self-contained.
import { COLORS } from './config.js';

function body(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.fill();
}

function eye(ctx, x, y, r, angry = false) {
  ctx.fillStyle = '#fbf6e9';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
  ctx.fill();
  if (angry) {
    ctx.strokeStyle = COLORS.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - r, y - r - 2);
    ctx.lineTo(x + r, y - r + 4);
    ctx.stroke();
  }
}

export function drawEnemy(ctx, enemy, x, y, t) {
  const cx = x + 150;
  const cy = y + 95;
  const bob = Math.sin(t * 2 + x) * 4;
  ctx.save();
  ctx.translate(0, bob);
  const art = enemy.art;
  if (art === 'goblin') {
    ctx.fillStyle = '#4a7a5c';
    ctx.beginPath(); ctx.moveTo(cx - 55, cy - 30); ctx.lineTo(cx - 95, cy - 70); ctx.lineTo(cx - 45, cy - 55); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 55, cy - 30); ctx.lineTo(cx + 95, cy - 70); ctx.lineTo(cx + 45, cy - 55); ctx.closePath(); ctx.fill();
    body(ctx, cx, cy, 130, 110, '#4a7a5c');
    eye(ctx, cx - 28, cy - 12, 13, true);
    eye(ctx, cx + 28, cy - 12, 13, true);
    ctx.strokeStyle = COLORS.ink; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 25, cy + 28); ctx.quadraticCurveTo(cx, cy + 42, cx + 25, cy + 28); ctx.stroke();
  } else if (art === 'imp') {
    ctx.fillStyle = '#a33327';
    ctx.beginPath(); ctx.moveTo(cx - 20, cy - 55); ctx.lineTo(cx - 32, cy - 88); ctx.lineTo(cx - 2, cy - 62); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 20, cy - 55); ctx.lineTo(cx + 32, cy - 88); ctx.lineTo(cx + 2, cy - 62); ctx.closePath(); ctx.fill();
    body(ctx, cx, cy, 110, 120, '#a33327');
    eye(ctx, cx - 22, cy - 10, 12, true);
    eye(ctx, cx + 22, cy - 10, 12, true);
    ctx.fillStyle = '#fbf6e9';
    ctx.beginPath(); ctx.moveTo(cx - 18, cy + 26); ctx.lineTo(cx - 8, cy + 38); ctx.lineTo(cx + 2, cy + 26); ctx.lineTo(cx + 12, cy + 38); ctx.lineTo(cx + 20, cy + 26); ctx.closePath(); ctx.fill();
  } else if (art === 'mite') {
    body(ctx, cx, cy + 10, 90, 70, '#8a6d3b');
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.strokeStyle = '#5a4630'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 40, cy + 10 + Math.sin(a) * 30);
      ctx.lineTo(cx + Math.cos(a) * 68, cy + 10 + Math.sin(a) * 48); ctx.stroke();
    }
    eye(ctx, cx - 16, cy - 2, 11);
    eye(ctx, cx + 16, cy - 2, 11);
  } else if (art === 'fiend' || art === 'editor') {
    body(ctx, cx, cy, 150, 130, '#3a2a4a');
    ctx.fillStyle = '#3a2a4a';
    ctx.beginPath(); ctx.moveTo(cx - 60, cy - 50); ctx.lineTo(cx - 30, cy - 95); ctx.lineTo(cx - 5, cy - 55); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 60, cy - 50); ctx.lineTo(cx + 30, cy - 95); ctx.lineTo(cx + 5, cy - 55); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8c85a';
    ctx.beginPath(); ctx.ellipse(cx - 26, cy - 8, 12, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 26, cy - 8, 12, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COLORS.ink;
    ctx.beginPath(); ctx.ellipse(cx - 26, cy - 8, 5, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 26, cy - 8, 5, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fbf6e9'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 30, cy + 32); ctx.lineTo(cx + 30, cy + 32); ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx + i * 12, cy + 32); ctx.lineTo(cx + i * 12, cy + 44); ctx.stroke();
    }
  } else if (art === 'wraith' || art === 'redactor') {
    ctx.fillStyle = 'rgba(230,230,240,0.9)';
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy + 60);
    ctx.quadraticCurveTo(cx - 70, cy - 40, cx, cy - 70);
    ctx.quadraticCurveTo(cx + 70, cy - 40, cx + 60, cy + 60);
    ctx.lineTo(cx + 30, cy + 40); ctx.lineTo(cx + 15, cy + 62); ctx.lineTo(cx, cy + 40);
    ctx.lineTo(cx - 15, cy + 62); ctx.lineTo(cx - 30, cy + 40);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = COLORS.ink; ctx.lineWidth = 2; ctx.stroke();
    eye(ctx, cx - 20, cy - 20, 10, true);
    eye(ctx, cx + 20, cy - 20, 10, true);
    ctx.strokeStyle = COLORS.ink; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy + 12, 12, 18, 0, 0, Math.PI); ctx.stroke();
  } else if (art === 'eel') {
    ctx.strokeStyle = '#5a7aa8'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 80, cy + 40);
    ctx.quadraticCurveTo(cx - 40, cy - 60, cx + 20, cy - 10);
    ctx.quadraticCurveTo(cx + 70, cy + 30, cx + 80, cy - 30);
    ctx.stroke();
    eye(ctx, cx + 72, cy - 38, 10, true);
  } else if (art === 'queen') {
    body(ctx, cx, cy + 10, 120, 120, '#1c1c1c');
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.moveTo(cx - 45, cy - 45); ctx.lineTo(cx - 45, cy - 85); ctx.lineTo(cx - 20, cy - 60);
    ctx.lineTo(cx, cy - 92); ctx.lineTo(cx + 20, cy - 60); ctx.lineTo(cx + 45, cy - 85);
    ctx.lineTo(cx + 45, cy - 45); ctx.closePath(); ctx.fill();
    eye(ctx, cx - 22, cy - 5, 11, true);
    eye(ctx, cx + 22, cy - 5, 11, true);
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 20, cy + 30); ctx.lineTo(cx + 20, cy + 30); ctx.stroke();
  } else if (art === 'assassin') {
    body(ctx, cx, cy, 110, 130, '#2a2a2a');
    ctx.fillStyle = '#2a2a2a';
    ctx.beginPath(); ctx.moveTo(cx - 55, cy - 40); ctx.lineTo(cx - 20, cy - 55); ctx.lineTo(cx - 45, cy - 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8c85a';
    ctx.beginPath(); ctx.ellipse(cx - 18, cy - 8, 9, 6, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 18, cy - 8, 9, 6, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 60, cy + 50); ctx.lineTo(cx + 95, cy - 20); ctx.stroke();
  } else if (art === 'serpent') {
    ctx.strokeStyle = '#2e4a3a'; ctx.lineWidth = 30; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 90, cy + 50);
    ctx.quadraticCurveTo(cx - 20, cy + 60, cx + 10, cy);
    ctx.quadraticCurveTo(cx + 30, cy - 50, cx + 70, cy - 40);
    ctx.stroke();
    ctx.fillStyle = '#2e4a3a';
    ctx.beginPath(); ctx.arc(cx + 78, cy - 42, 22, 0, Math.PI * 2); ctx.fill();
    eye(ctx, cx + 72, cy - 48, 7, true);
    ctx.strokeStyle = '#a33327'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + 96, cy - 34); ctx.lineTo(cx + 110, cy - 28); ctx.moveTo(cx + 96, cy - 34); ctx.lineTo(cx + 108, cy - 40); ctx.stroke();
  } else {
    body(ctx, cx, cy, 120, 120, '#6e5a3a');
    eye(ctx, cx - 24, cy - 10, 12);
    eye(ctx, cx + 24, cy - 10, 12);
  }
  ctx.restore();
  // Boss crown marker.
  if (enemy.boss) {
    ctx.fillStyle = COLORS.gold;
    ctx.font = 'bold 15px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('★ BOSS', x + 8, y + 20);
  }
}
