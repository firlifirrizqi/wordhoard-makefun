// Debrief renderer. One job: the victory screen — LEXICON RECLAIMED, the
// grade, the stats, and the logbook of the run's best words.
import { W, COLORS, FONTS } from './config.js';
import { drawBackground, drawPanel } from './backgroundArt.js';
import { bestWords } from './bestWordsLog.js';
import { summaryLine } from './debriefStats.js';

const GRADE_COLORS = { S: '#c9a227', A: '#2e4a3a', B: '#33507a', C: '#4a3d2a', D: '#8a7a5c' };

export function drawDebrief(ctx, state) {
  drawBackground(ctx);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('LEXICON RECLAIMED!', W / 2, 110);
  ctx.fillStyle = COLORS.green;
  ctx.font = FONTS.subheading;
  ctx.fillText('The Silent Editor is defeated. The Last Dictionary is yours.', W / 2, 148);

  // Grade medallion.
  const grade = state.grade || 'A';
  ctx.fillStyle = GRADE_COLORS[grade] || COLORS.gold;
  ctx.beginPath();
  ctx.arc(W / 2, 228, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fbf6e9';
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillText(grade, W / 2, 248);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.bodyBold;
  ctx.fillText('DELVE GRADE', W / 2, 306);

  drawPanel(ctx, W / 2 - 380, 330, 760, 120);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.body;
  ctx.fillText(summaryLine(state.stats, 'won'), W / 2, 366);
  ctx.fillStyle = COLORS.inkSoft;
  ctx.fillText(`Total damage ${state.stats.totalDamage} · Coins earned ${state.stats.coinsEarned} · Relics ${state.stats.relicsBought} · Best combo ×${state.comboBest}`, W / 2, 396);
  ctx.fillText(`Full hands ${state.stats.fullHands} · Words rejected ${state.stats.invalidWords}`, W / 2, 422);

  // Best-words logbook.
  drawPanel(ctx, W / 2 - 380, 470, 760, 130);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.bodyBold;
  ctx.fillText('LOGBOOK — BEST WORDS', W / 2, 498);
  const words = bestWords(state);
  ctx.font = FONTS.body;
  if (words.length === 0) {
    ctx.fillStyle = COLORS.inkSoft;
    ctx.fillText('No words recorded.', W / 2, 540);
  } else {
    const line = words.map((w, i) => `${i + 1}. ${w.word} (${w.damage})`).join('   ');
    ctx.fillStyle = COLORS.ink;
    ctx.fillText(line, W / 2, 540);
  }
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.small;
  ctx.fillText('Press R to delve again · Esc for the title', W / 2, 640);
  ctx.restore();
}
