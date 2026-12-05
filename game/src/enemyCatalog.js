// Enemy catalogue. One job: every foe in the Lexicon ruins — name, HP,
// art kind, and how hard it hits — grouped by act.
export const ENEMIES = {
  1: [
    { id: 'gutter-goblin', name: 'Gutter Goblin', hp: 18, art: 'goblin', strike: [4, 6], flavor: 'Chews on loose letters.' },
    { id: 'ink-imp', name: 'Ink Imp', hp: 22, art: 'imp', strike: [5, 7], flavor: 'Splatters your best words.' },
    { id: 'paper-mite', name: 'Paper Mite', hp: 16, art: 'mite', strike: [3, 5], flavor: 'Nibbles the margins.' },
    { id: 'margin-fiend', name: 'Margin Fiend', hp: 26, art: 'fiend', strike: [6, 8], flavor: 'Lives in the white space.', boss: true },
  ],
  2: [
    { id: 'redactor', name: 'Redactor', hp: 30, art: 'redactor', strike: [6, 8], flavor: 'Blacks out whole sentences.' },
    { id: 'whiteout-wraith', name: 'Whiteout Wraith', hp: 34, art: 'wraith', strike: [6, 9], flavor: 'Erases what you just wrote.' },
    { id: 'eraser-eel', name: 'Eraser Eel', hp: 28, art: 'eel', strike: [5, 8], flavor: 'Slippery, smudged, smug.' },
    { id: 'censor-queen', name: 'The Censor Queen', hp: 55, art: 'queen', strike: [7, 10], flavor: 'Bans letters by royal decree.', boss: true },
  ],
  3: [
    { id: 'apostrophe-assassin', name: 'Apostrophe Assassin', hp: 38, art: 'assassin', strike: [7, 9], flavor: 'Strikes from the possessive.' },
    { id: 'semicolon-serpent', name: 'Semicolon Serpent', hp: 42, art: 'serpent', strike: [7, 10], flavor: 'Joins clauses; splits heroes.' },
    { id: 'footnote-fiend', name: 'Footnote Fiend', hp: 36, art: 'fiend', strike: [6, 9], flavor: 'Hides at the bottom of the page.' },
    { id: 'silent-editor', name: 'The Silent Editor', hp: 70, art: 'editor', strike: [8, 11], flavor: 'He deleted the Last Dictionary.', boss: true },
  ],
};

export function enemyPool(act) {
  return ENEMIES[act].filter((e) => !e.boss);
}

export function bossOf(act) {
  return ENEMIES[act].find((e) => e.boss);
}

export function enemyById(id) {
  for (const act of [1, 2, 3]) {
    const found = ENEMIES[act].find((e) => e.id === id);
    if (found) return found;
  }
  return null;
}
