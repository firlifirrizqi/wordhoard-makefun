// Battle board renderer. One job: compose the whole fight screen —
// background, HUD, enemy, log, word bar, hand, and buttons — in one place.
import { W, COLORS, FONTS } from './config.js';
import { HAND_Y, HINT_BUTTON, SWAP_BUTTON, FOOTER_Y, handTileRect } from './layout.js';
import { drawBackground, drawPanel, roundRect } from './backgroundArt.js';
import { drawHud } from './hudRenderer.js';
import { drawEnemyPanel } from './enemyRenderer.js';
import { drawLog } from './logRenderer.js';
import { drawWordBar } from './wordBarRenderer.js';
import { drawTile } from './tileRenderer.js';
import { drawParticles } from './particles.js';
import { drawFloats } from './floatingText.js';
import { drawBanner } from './bannerRenderer.js';
import { hintCost } from './hintSystem.js';
import { ACT_ONE } from './actOne.js';
import { ACT_TWO } from './actTwo.js';
import { ACT_THREE } from './actThree.js';

const ACT_TINTS = { 1: ACT_ONE.tint, 2: ACT_TWO.tint, 3: ACT_THREE.tint };

export function drawBattle(ctx, state, ui, t) {
  drawBackground(ctx, ACT_TINTS[state.act]);
  drawHud(ctx, state);
  drawEnemyPanel(ctx, state, t);
  drawLog(ctx, state);
  drawWordBar(ctx, state, ui.hover);

  // Hand of tiles.
  state.hand.forEach((tile, i) => {
    const r = handTileRect(i, state.hand.length);
    drawTile(ctx, tile, r.x, r.y, r.w, { lifted: tile.used });
  });

  // Buttons row.
  ctx.save();
  ctx.font = FONTS.button;
  ctx.textAlign = 'center';
  ctx.fillStyle = state.player.coins >= hintCost(state) ? COLORS.blue : '#b8ab8d';
  roundRect(ctx, HINT_BUTTON.x, HINT_BUTTON.y, HINT_BUTTON.w, HINT_BUTTON.h, 10);
  ctx.fill();
  ctx.fillStyle = '#fbf6e9';
  ctx.fillText(`HINT (H) ${hintCost(state) === 0 ? 'FREE' : `−${hintCost(state)}c`}`, HINT_BUTTON.x + HINT_BUTTON.w / 2, HINT_BUTTON.y + 29);

  const hasThesaurus = state.player.relics.includes('thesaurus');
  ctx.fillStyle = hasThesaurus && !state.player.thesaurusUsed ? COLORS.purple : '#b8ab8d';
  roundRect(ctx, SWAP_BUTTON.x, SWAP_BUTTON.y, SWAP_BUTTON.w, SWAP_BUTTON.h, 10);
  ctx.fill();
  ctx.fillStyle = '#fbf6e9';
  ctx.fillText('SWAP HAND (T)', SWAP_BUTTON.x + SWAP_BUTTON.w / 2, SWAP_BUTTON.y + 29);

  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.small;
  ctx.textAlign = 'left';
  ctx.fillText('Click a tile to add it · click it again in the word bar to remove it · Backspace removes the last letter', 470, SWAP_BUTTON.y + 28);
  ctx.fillStyle = COLORS.inkSoft;
  ctx.textAlign = 'center';
  ctx.fillText('Esc title · M mute and R restart work on the title & end screens', W / 2, FOOTER_Y + 28);
  ctx.restore();

  drawParticles(ctx, ui);
  drawFloats(ctx, ui);
  drawBanner(ctx, ui);
}
