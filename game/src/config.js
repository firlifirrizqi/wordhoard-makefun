// WORDHOARD — shared tuning and palette. One job: constants, no logic.
// A word-deckbuilder delve: spell words to strike, rare letters hit harder,
// draft letters between encounters, buy relics, beat 3 acts and 3 bosses.
export const W = 1280;
export const H = 720;

export const COLORS = {
  parchment: '#f3e9d2',
  parchmentDark: '#e6d7b8',
  ink: '#241c12',
  inkSoft: '#4a3d2a',
  gold: '#c9a227',
  goldBright: '#e8c85a',
  red: '#a33327',
  redSoft: '#c65a4a',
  green: '#2e4a3a',
  greenBright: '#4a7a5c',
  blue: '#33507a',
  blueSoft: '#5a7aa8',
  purple: '#5a3a6e',
  tile: '#fbf6e9',
  tileUsed: '#d8cba6',
  panel: '#efe3c2',
  panelDark: '#dccda4',
  shadow: 'rgba(36,28,18,0.35)',
};

export const TUNING = {
  playerMaxHp: 40,
  handSize: 7,
  minWordLength: 3,
  maxWordLength: 7,
  coinsPerWord: 2,
  coinsPerExtraLetter: 1,
  encounterWinCoins: 8,
  bossWinCoins: 15,
  fullHandBonus: 15,
  rareBonusPerLetter: 3,
  lengthBonusPerLetter: 2,
  comboStep: 0.1,
  comboCap: 2.0,
  hintCost: 2,
  shopRelicsShown: 3,
  draftOptions: 3,
  acts: 3,
  encountersPerAct: 4,
};

export const FONTS = {
  title: 'bold 64px Georgia, "Times New Roman", serif',
  heading: 'bold 30px Georgia, "Times New Roman", serif',
  subheading: 'bold 20px Georgia, "Times New Roman", serif',
  body: '16px Georgia, "Times New Roman", serif',
  bodyBold: 'bold 16px Georgia, "Times New Roman", serif',
  small: '14px Georgia, "Times New Roman", serif',
  tile: 'bold 34px Georgia, "Times New Roman", serif',
  tileValue: 'bold 13px Arial, sans-serif',
  hud: 'bold 18px Arial, sans-serif',
  button: 'bold 20px Arial, sans-serif',
};
