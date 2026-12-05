// Draft renderer. One job: the 3-letter draft choice after a win — big
// cards, clear blurbs, and what the deck looks like now.
import { W, COLORS, FONTS } from './config.js';
import { drawBackground, drawPanel } from './backgroundArt.js';
import { drawTile } from './tileRenderer.js';
import { deckLetterCounts } from './deckBuilder.js';
import { campaignLabel } from './campaignMap.js';

export function drawDraft(ctx, state) {
  drawBackground(ctx);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('DRAFT A LETTER', W / 2, 96);
  ctx.fillStyle = COLORS.green;
  ctx.font = FONTS.subheading;
  ctx.fillText('Victory! Choose one letter to add to your deck.', W / 2, 132);
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.body;
  ctx.fillText('Drafted letters are drawn into future hands — rare letters hit harder, vowels keep hands playable.', W / 2, 160);

  const options = state.draft || [];
  const cardW = 260;
  const gap = 40;
  const total = options.length * cardW + (options.length - 1) * gap;
  let x = (W - total) / 2;
  options.forEach((opt, i) => {
    drawPanel(ctx, x, 200, cardW, 260);
    drawTile(ctx, { letter: opt.letter, value: 0, used: false, id: 0 }, x + cardW / 2 - 39, 240, 78);
    ctx.fillStyle = COLORS.ink;
    ctx.font = FONTS.heading;
    ctx.fillText(opt.letter, x + cardW / 2, 370);
    ctx.font = FONTS.body;
    ctx.fillStyle = COLORS.inkSoft;
    ctx.fillText(opt.blurb, x + cardW / 2, 404);
    ctx.fillStyle = COLORS.red;
    ctx.font = FONTS.button;
    ctx.fillText(`[ ${i + 1} ]  TAKE`, x + cardW / 2, 446);
    x += cardW + gap;
  });

  // Deck composition strip.
  const counts = deckLetterCounts(state.player.deck);
  const letters = Object.keys(counts).sort();
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.bodyBold;
  ctx.fillText(`Your deck now: ${state.player.deck.length} letters`, W / 2, 520);
  ctx.font = '16px monospace, monospace';
  ctx.fillStyle = COLORS.ink;
  const line = letters.map((l) => `${l}×${counts[l]}`).join('  ');
  ctx.fillText(line, W / 2, 548);
  ctx.font = FONTS.small;
  ctx.fillStyle = COLORS.inkSoft;
  ctx.fillText(`${campaignLabel(state)} — next: encounter ${state.encounter + 1}`, W / 2, 600);
  ctx.restore();
}
