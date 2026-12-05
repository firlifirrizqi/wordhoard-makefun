// Screen registry. One job: map a screen name to its render/click/key
// functions, so main.js never has a switch statement to maintain.
import { renderTitle, clickTitle, keyTitle } from './titleScreen.js';
import { renderHowTo, clickHowTo, keyHowTo } from './howToScreen.js';
import { renderBattle, clickBattle, keyBattle } from './battleScreen.js';
import { renderDraft, clickDraft, keyDraft } from './draftScreen.js';
import { renderShop, clickShop, keyShop } from './shopScreen.js';
import { renderDebrief, clickDebrief, keyDebrief } from './debriefScreen.js';
import { renderGameOver, clickGameOver, keyGameOver } from './gameOverScreen.js';

export const SCREENS = {
  title: { render: renderTitle, click: clickTitle, key: keyTitle },
  howto: { render: renderHowTo, click: clickHowTo, key: keyHowTo },
  battle: { render: renderBattle, click: clickBattle, key: keyBattle },
  draft: { render: renderDraft, click: clickDraft, key: keyDraft },
  shop: { render: renderShop, click: clickShop, key: keyShop },
  debrief: { render: renderDebrief, click: clickDebrief, key: keyDebrief },
  gameover: { render: renderGameOver, click: clickGameOver, key: keyGameOver },
};

export function currentScreen(state) {
  return SCREENS[state.screen] || SCREENS.title;
}
