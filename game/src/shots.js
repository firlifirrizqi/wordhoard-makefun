// Shot staging. One job: build the four deterministic scenes the screenshots
// are taken from (?shot=battle|howto|shop|debrief&seed=1) — real game state,
// no mocks, so the screenshots are honest renders of the game itself.
import { createRun, logEvent, setMessage } from './state.js';
import { makeTile } from './tileFactory.js';
import { enemyById } from './enemyCatalog.js';
import { startingDeck } from './deckBuilder.js';

function baseBattle(seed) {
  const state = createRun(seed);
  state.screen = 'battle';
  state.act = 2;
  state.encounter = 3;
  state.turn = 5;
  state.player.hp = 28;
  state.player.coins = 47;
  state.player.relics = ['silent-e', 'sharp-quill'];
  state.player.deck = startingDeck();
  state.combo = 3;
  state.comboBest = 4;
  const def = enemyById('whiteout-wraith');
  state.enemy = {
    id: def.id, name: def.name, art: def.art,
    hp: 18, maxHp: def.hp, armor: 2, strike: def.strike,
    flavor: def.flavor, boss: false,
    intent: { type: 'strike', value: 7, label: 'Strikes for 7' },
  };
  // Hand spells QUARTZ, with a spare E.
  const letters = ['Q', 'U', 'A', 'R', 'T', 'Z', 'E'];
  state.hand = letters.map((l) => makeTile(l));
  for (let i = 0; i < 6; i++) {
    state.hand[i].used = true;
    state.word.push(state.hand[i]);
  }
  state.stats.wordsCast = 23;
  state.stats.totalDamage = 312;
  state.stats.bestWord = 'QUARTZ';
  state.stats.bestDamage = 24;
  state.stats.coinsEarned = 61;
  state.stats.encountersWon = 5;
  state.bestWords = [
    { word: 'QUARTZ', damage: 24 },
    { word: 'JAZZ', damage: 21 },
    { word: 'WIZARD', damage: 19 },
    { word: 'PIXEL', damage: 14 },
    { word: 'BRAVE', damage: 11 },
  ];
  logEvent(state, 'QUARTZ — 24 damage! (+4 coins)', 'good');
  logEvent(state, 'Whiteout Wraith shields 2.', 'bad');
  logEvent(state, 'JAZZ — 21 damage! (+3 coins)', 'good');
  logEvent(state, 'Combo ×1.3 — keep it going!', 'info');
  logEvent(state, 'Drafted “Z” into your deck.', 'good');
  setMessage(state, 'QUARTZ — 24 damage!', 'RARE ×2 · COMBO ×1.3');
  return state;
}

function baseHowTo(seed) {
  const state = createRun(seed);
  state.screen = 'howto';
  return state;
}

function baseShop(seed) {
  const state = createRun(seed);
  state.screen = 'shop';
  state.act = 1;
  state.encounter = 4;
  state.player.hp = 30;
  state.player.coins = 62;
  state.player.relics = ['inkwell'];
  state.player.deck = startingDeck();
  state.stats.encountersWon = 4;
  state.stats.coinsEarned = 78;
  state.shop = [
    { id: 'silent-e', name: 'Silent E', cost: 15, icon: 'E', desc: 'Words ending in E deal +4 damage.' },
    { id: 'quill-q', name: 'Quill of Q', cost: 25, icon: 'Q', desc: 'Q is worth double its letter value.' },
    { id: 'thesaurus', name: 'Thesaurus', cost: 30, icon: 'T', desc: 'Press T once per fight to swap your whole hand.' },
  ];
  return state;
}

function baseDebrief(seed) {
  const state = createRun(seed);
  state.screen = 'debrief';
  state.result = 'won';
  state.grade = 'S';
  state.stats.wordsCast = 47;
  state.stats.bestWord = 'QUARTZ';
  state.stats.bestDamage = 24;
  state.stats.totalDamage = 486;
  state.stats.encountersWon = 12;
  state.stats.coinsEarned = 214;
  state.stats.relicsBought = 4;
  state.stats.fullHands = 2;
  state.stats.invalidWords = 3;
  state.comboBest = 6;
  state.player.relics = ['silent-e', 'sharp-quill', 'inkwell', 'gilded-page'];
  state.bestWords = [
    { word: 'QUARTZ', damage: 24 },
    { word: 'JAZZ', damage: 21 },
    { word: 'WIZARD', damage: 19 },
    { word: 'ZEBRA', damage: 16 },
    { word: 'PIXEL', damage: 14 },
  ];
  return state;
}

export function stageShot(name, seed) {
  if (name === 'battle') return baseBattle(seed);
  if (name === 'howto') return baseHowTo(seed);
  if (name === 'shop') return baseShop(seed);
  if (name === 'debrief') return baseDebrief(seed);
  return null;
}

export function shotNames() {
  return ['battle', 'howto', 'shop', 'debrief'];
}
