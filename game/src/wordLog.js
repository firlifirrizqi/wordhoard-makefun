// Word log. One job: the short history of words cast this run, newest first,
// shown in the battle log panel.
export function pushWordLog(state, word, damage) {
  state.wordLog = state.wordLog || [];
  state.wordLog.unshift({ word, damage });
  if (state.wordLog.length > 6) state.wordLog.length = 6;
}

export function wordLog(state) {
  return state.wordLog || [];
}
