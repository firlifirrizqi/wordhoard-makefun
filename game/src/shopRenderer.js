// Shop renderer. One job: the relic shop between acts — 3 relic cards with
// prices, the player's coins and deck, and the way onward.
import { W, COLORS, FONTS } from './config.js';
import { drawBackground, drawPanel } from './backgroundArt.js';
import { deckLetterCounts } from './deckBuilder.js';

export function drawShop(ctx, state) {
  drawBackground(ctx);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('THE RELIC SHOP', W / 2, 96);
  ctx.fillStyle = COLORS.green;
  ctx.font = FONTS.subheading;
  ctx.fillText('The boss is beaten. Spend your coins — then rest and face the next act.', W / 2, 132);
  ctx.fillStyle = COLORS.gold;
  ctx.font = FONTS.heading;
  ctx.fillText(`◉ ${state.player.coins} coins`, W / 2, 172);

  const items = state.shop || [];
  const cardW = 300;
  const gap = 36;
  const total = items.length * cardW + (items.length - 1) * gap;
  let x = (W - total) / 2;
  items.forEach((relic, i) => {
    const owned = state.player.relics.includes(relic.id);
    const afford = state.player.coins >= relic.cost;
    drawPanel(ctx, x, 200, cardW, 250, owned ? '#d8cba6' : COLORS.panel);
    ctx.fillStyle = COLORS.gold;
    ctx.beginPath();
    ctx.arc(x + cardW / 2, 248, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = COLORS.ink;
    ctx.font = 'bold 30px Arial, sans-serif';
    ctx.fillText(relic.icon, x + cardW / 2, 259);
    ctx.fillStyle = COLORS.ink;
    ctx.font = FONTS.heading;
    ctx.fillText(relic.name, x + cardW / 2, 320);
    ctx.font = FONTS.body;
    ctx.fillStyle = COLORS.inkSoft;
    wrapCenter(ctx, relic.desc, x + cardW / 2, 348, cardW - 40);
    ctx.font = FONTS.button;
    ctx.fillStyle = owned ? COLORS.green : afford ? COLORS.red : '#8a7a5c';
    ctx.fillText(owned ? 'OWNED ✓' : `[ ${i + 1} ]  ${relic.cost} coins`, x + cardW / 2, 424);
    x += cardW + gap;
  });

  const counts = deckLetterCounts(state.player.deck);
  const letters = Object.keys(counts).sort();
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.bodyBold;
  ctx.fillText(`Deck: ${state.player.deck.length} letters — ${letters.map((l) => `${l}×${counts[l]}`).join('  ')}`, W / 2, 500);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.body;
  ctx.fillText(`Relics owned: ${state.player.relics.length > 0 ? state.player.relics.join(', ') : 'none yet'}`, W / 2, 530);

  ctx.fillStyle = COLORS.red;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 170, 566, 340, 60, 12);
  ctx.fill();
  ctx.fillStyle = '#fbf6e9';
  ctx.font = FONTS.button;
  ctx.fillText('REST +8 HP · NEXT ACT  ⏎', W / 2, 604);
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.small;
  ctx.fillText('Click a relic card or press 1–3 to buy · Enter to continue', W / 2, 652);
  ctx.restore();
}

function wrapCenter(ctx, text, cx, y, maxW) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, cx, yy);
      line = word;
      yy += 22;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, cx, yy);
}
