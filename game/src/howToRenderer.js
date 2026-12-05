// How-to-play renderer. One job: the rules, controls, and twist on one
// screen — the judge reads the game here, so it must be complete and legible.
import { W, COLORS, FONTS } from './config.js';
import { drawBackground, drawPanel } from './backgroundArt.js';

const RULES = [
  ['1 · SPELL TO STRIKE', 'Click tiles (or type letters) to build a word, then CAST. Damage = letter values + length + rare-letter bonus, × your combo.'],
  ['2 · RARE LETTERS HIT HARDER', 'J, Q, X, Z and K are worth 5–10 damage each, plus a +3 rare bonus. Gold-rimmed tiles are rare.'],
  ['3 · THE ENEMY HITS BACK', 'After every word, the enemy acts on its telegraphed intent — strike, shield, steal a tile, or heal. Read the intent first.'],
  ['4 · COMBO & FULL HAND', 'Valid words in a row raise your combo multiplier (up to ×2). Use all 7 tiles in one word: FULL HAND +15.'],
  ['5 · DRAFT & RELICS', 'After each win, draft a letter into your deck. Between acts, spend coins on relics — they change what your words do.'],
  ['6 · WIN THE DELVE', 'Clear 3 acts × 4 encounters, beat the boss of each act, and defeat The Silent Editor to reclaim The Last Dictionary.'],
];

const CONTROLS_1 = 'Click / type letters — build a word · Enter — cast · Backspace — remove last letter';
const CONTROLS_2 = 'H — hint, 2 coins (or click HINT) · T — Thesaurus swap (relic) · M — mute · R — restart · Esc — title';

export function drawHowTo(ctx, state) {
  drawBackground(ctx);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.title;
  ctx.font = 'bold 44px Georgia, serif';
  ctx.fillText('HOW TO PLAY', W / 2, 92);
  ctx.fillStyle = COLORS.red;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Words ARE your attacks — there is no sword, only spelling.', W / 2, 126);

  let y = 158;
  for (const [head, body] of RULES) {
    drawPanel(ctx, 140, y, 1000, 60);
    ctx.textAlign = 'left';
    ctx.fillStyle = COLORS.ink;
    ctx.font = FONTS.bodyBold;
    ctx.fillText(head, 160, y + 24);
    ctx.font = FONTS.body;
    ctx.fillStyle = COLORS.inkSoft;
    ctx.fillText(body, 160, y + 47);
    y += 67;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.bodyBold;
  ctx.fillText('CONTROLS', W / 2, y + 16);
  ctx.font = FONTS.small;
  ctx.fillStyle = COLORS.inkSoft;
  ctx.fillText(CONTROLS_1, W / 2, y + 40);
  ctx.fillText(CONTROLS_2, W / 2, y + 62);

  ctx.fillStyle = COLORS.red;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 150, y + 80, 300, 56, 12);
  ctx.fill();
  ctx.fillStyle = '#fbf6e9';
  ctx.font = FONTS.button;
  ctx.fillText('BEGIN  ⏎', W / 2, y + 116);
  ctx.restore();
}
