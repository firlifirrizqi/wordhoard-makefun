// Run history. One job: remember the best run across visits (localStorage,
// always guarded — the hosting page may forbid storage).
import { loadStored, saveStored } from './saveGame.js';

const KEY = 'wordhoard-best-run-v1';

export function loadBestRun() {
  return loadStored(KEY);
}

export function saveBestRun(state) {
  const prev = loadBestRun();
  const entry = {
    result: state.result,
    grade: state.grade,
    encountersWon: state.stats.encountersWon,
    bestWord: state.stats.bestWord,
    bestDamage: state.stats.bestDamage,
    wordsCast: state.stats.wordsCast,
    totalDamage: state.stats.totalDamage,
  };
  if (!prev || entry.encountersWon > prev.encountersWon
    || (entry.encountersWon === prev.encountersWon && entry.totalDamage > prev.totalDamage)) {
    saveStored(KEY, entry);
    return entry;
  }
  return prev;
}
