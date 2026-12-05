// Keyboard help. One job: the one-line control summary shown on the battle
// screen footer and the title screen.
export const CONTROL_LINES = [
  'Click tiles or type letters to spell · Enter casts the word',
  'Backspace removes a letter · H hint (2 coins) · T Thesaurus swap (relic)',
  'Esc back to title · M mute and R restart work on title & end screens',
];

export function controlLine(i) {
  return CONTROL_LINES[i] || '';
}
