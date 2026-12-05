// Best-words logbook. One job: remember the run's hardest-hitting words for
// the debrief screen.
export function recordBestWord(state, word, damage) {
  state.bestWords = state.bestWords || [];
  state.bestWords.push({ word, damage });
  state.bestWords.sort((a, b) => b.damage - a.damage);
  if (state.bestWords.length > 5) state.bestWords.length = 5;
  if (damage > state.stats.bestDamage) {
    state.stats.bestDamage = damage;
    state.stats.bestWord = word;
  }
}

export function bestWords(state) {
  return state.bestWords || [];
}
