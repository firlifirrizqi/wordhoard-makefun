// Debrief stats. One job: turn run stats into a grade and a summary line.
export function computeGrade(stats, result) {
  if (result !== 'won') {
    if (stats.encountersWon >= 8) return 'B';
    if (stats.encountersWon >= 4) return 'C';
    return 'D';
  }
  const score = stats.totalDamage + stats.wordsCast * 5 + stats.bestDamage * 2;
  if (score >= 700) return 'S';
  if (score >= 520) return 'A';
  if (score >= 380) return 'B';
  return 'C';
}

export function summaryLine(stats, result) {
  if (result === 'won') {
    return `${stats.encountersWon} encounters cleared · ${stats.wordsCast} words cast · best word ${stats.bestWord || '—'} (${stats.bestDamage} damage)`;
  }
  return `${stats.encountersWon} encounters cleared before the ink ran dry · best word ${stats.bestWord || '—'} (${stats.bestDamage} damage)`;
}
