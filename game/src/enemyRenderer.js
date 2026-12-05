// Enemy panel renderer. One job: the foe's name, HP bar, armor, intent
// bubble, and art — the top half of the battle screen.
import { COLORS, FONTS } from './config.js';
import { ENEMY_ART, ENEMY_INFO } from './layout.js';
import { drawPanel } from './backgroundArt.js';
import { drawEnemy } from './enemyArt.js';

function bar(ctx, x, y, w, h, frac, fill, bg = '#c9b896') {
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, Math.max(0, Math.min(1, frac)) * w, h);
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}

export function drawEnemyPanel(ctx, state, t) {
  const enemy = state.enemy;
  if (!enemy) return;
  drawPanel(ctx, ENEMY_ART.x - 10, ENEMY_ART.y - 10, ENEMY_ART.w + 20, ENEMY_ART.h + 20, COLORS.panelDark);
  drawEnemy(ctx, enemy, ENEMY_ART.x, ENEMY_ART.y, t);

  drawPanel(ctx, ENEMY_INFO.x, ENEMY_INFO.y, ENEMY_INFO.w, ENEMY_INFO.h);
  ctx.save();
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.heading;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(enemy.name, ENEMY_INFO.x + 18, ENEMY_INFO.y + 42);
  ctx.font = FONTS.small;
  ctx.fillStyle = COLORS.inkSoft;
  ctx.fillText(enemy.flavor, ENEMY_INFO.x + 18, ENEMY_INFO.y + 66);
  bar(ctx, ENEMY_INFO.x + 18, ENEMY_INFO.y + 82, 300, 20, enemy.hp / enemy.maxHp, COLORS.red);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.bodyBold;
  ctx.fillText(`HP ${enemy.hp} / ${enemy.maxHp}`, ENEMY_INFO.x + 330, ENEMY_INFO.y + 99);
  if (enemy.armor > 0) {
    ctx.fillStyle = COLORS.blue;
    ctx.fillText(`🛡 Armor ${enemy.armor}`, ENEMY_INFO.x + 18, ENEMY_INFO.y + 128);
  }
  // Intent bubble.
  if (enemy.intent) {
    ctx.fillStyle = COLORS.ink;
    ctx.font = FONTS.bodyBold;
    ctx.fillText(`Next: ${enemy.intent.label}`, ENEMY_INFO.x + 18, ENEMY_INFO.y + 156);
  }
  ctx.restore();
}
