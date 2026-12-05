// Title renderer. One job: the title screen — name, premise, best run,
// and the big start button.
import { W, H, COLORS, FONTS } from './config.js';
import { drawBackground, drawPanel } from './backgroundArt.js';

export function drawTitle(ctx, state, ui, t) {
  drawBackground(ctx);
  ctx.save();
  ctx.textAlign = 'center';
  const bob = Math.sin(t * 1.4) * 3;
  ctx.translate(0, bob);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.title;
  ctx.fillText('WORDHOARD', W / 2, 190);
  ctx.fillStyle = COLORS.gold;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('— A Word-Deckbuilder Delve —', W / 2, 228);
  ctx.restore();

  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('Words are your weapons. The Lexicon ruins are full of things that eat them.', W / 2, 272);
  ctx.fillText('Spell words to strike. Rare letters hit harder. Draft letters, buy relics, beat 3 acts.', W / 2, 300);

  drawPanel(ctx, W / 2 - 330, 330, 660, 150);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.bodyBold;
  ctx.fillText('7-letter hands · 10 relics · 3 acts · 12 encounters · 3 bosses', W / 2, 366);
  ctx.font = FONTS.body;
  ctx.fillStyle = COLORS.inkSoft;
  ctx.fillText('Every word you cast is an attack. Every letter you draft changes', W / 2, 398);
  ctx.fillText('what your future hands can say. Defeat The Silent Editor and', W / 2, 422);
  ctx.fillText('reclaim The Last Dictionary.', W / 2, 446);

  // Start button.
  const pulse = 0.9 + Math.sin(t * 3) * 0.1;
  ctx.fillStyle = COLORS.red;
  ctx.globalAlpha = pulse;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 150, 510, 300, 64, 12);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#fbf6e9';
  ctx.font = FONTS.button;
  ctx.fillText('BEGIN THE DELVE  ⏎', W / 2, 550);

  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = FONTS.small;
  ctx.fillText('Click or press Enter · H how to play · M mute', W / 2, 606);
  if (state.best) {
    ctx.fillStyle = COLORS.green;
    ctx.font = FONTS.bodyBold;
    ctx.fillText(`Best run: ${state.best.result === 'won' ? 'LEXICON RECLAIMED' : `${state.best.encountersWon} encounters`} · grade ${state.best.grade} · best word ${state.best.bestWord || '—'} (${state.best.bestDamage})`, W / 2, 640);
  }
  ctx.restore();
}
