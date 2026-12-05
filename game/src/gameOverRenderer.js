// Game-over renderer. One job: the defeat screen — what the run achieved,
// the best word, and the way back in.
import { W, COLORS, FONTS } from './config.js';
import { drawBackground, drawPanel } from './backgroundArt.js';
import { bestWords } from './bestWordsLog.js';
import { summaryLine } from './debriefStats.js';

export function drawGameOver(ctx, state) {
  drawBackground(ctx);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.red;
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('THE INK RUNS DRY', W / 2, 130);
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('The Lexicon keeps its secrets — this time.', W / 2, 168);

  drawPanel(ctx, W / 2 - 380, 210, 760, 140);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.body;
  ctx.fillText(summaryLine(state.stats, 'lost'), W / 2, 250);
  ctx.fillStyle = COLORS.inkSoft;
  ctx.fillText(`Total damage ${state.stats.totalDamage} · Coins earned ${state.stats.coinsEarned} · Best combo ×${state.comboBest}`, W / 2, 282);
  ctx.fillText(`Full hands ${state.stats.fullHands} · Words rejected ${state.stats.invalidWords}`, W / 2, 310);

  drawPanel(ctx, W / 2 - 380, 370, 760, 110);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.bodyBold;
  ctx.fillText('LOGBOOK — BEST WORDS', W / 2, 400);
  const words = bestWords(state);
  ctx.font = FONTS.body;
  if (words.length === 0) {
    ctx.fillStyle = COLORS.inkSoft;
    ctx.fillText('No words recorded.', W / 2, 440);
  } else {
    ctx.fillStyle = COLORS.ink;
    ctx.fillText(words.map((w, i) => `${i + 1}. ${w.word} (${w.damage})`).join('   '), W / 2, 440);
  }

  ctx.fillStyle = COLORS.red;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 150, 520, 300, 60, 12);
  ctx.fill();
  ctx.fillStyle = '#fbf6e9';
  ctx.font = FONTS.button;
  ctx.fillText('DELVE AGAIN  (R)', W / 2, 558);
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.small;
  ctx.fillText('Esc for the title · your best run is remembered', W / 2, 612);
  ctx.restore();
}
