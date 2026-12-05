// The starting letter deck. One job: the 40-letter bag every run begins with,
// and a count of what the deck holds (shown in the shop/draft screens).
const BAG = {
  A: 4, E: 5, I: 3, O: 3, U: 2,
  B: 2, C: 2, D: 2, F: 1, G: 2, H: 2, J: 1, K: 1, L: 3, M: 2, N: 3,
  P: 2, Q: 1, R: 3, S: 3, T: 4, V: 1, W: 1, X: 1, Y: 2, Z: 1,
};

export function startingDeck() {
  const deck = [];
  for (const [letter, count] of Object.entries(BAG)) {
    for (let i = 0; i < count; i++) deck.push(letter);
  }
  return deck;
}

export function deckLetterCounts(deck) {
  const counts = {};
  for (const ch of deck) counts[ch] = (counts[ch] || 0) + 1;
  return counts;
}

export function deckSize(deck) {
  return deck.length;
}
