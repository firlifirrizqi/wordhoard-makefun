// Relic catalogue. One job: every relic the shop can sell — name, cost,
// what it does, and the one-letter icon drawn on its card.
export const RELICS = [
  { id: 'silent-e', name: 'Silent E', cost: 15, icon: 'E', desc: 'Words ending in E deal +4 damage.' },
  { id: 'plural-s', name: 'Plural S', cost: 15, icon: 'S', desc: 'Words ending in S deal +3 damage and earn +2 coins.' },
  { id: 'quill-q', name: 'Quill of Q', cost: 25, icon: 'Q', desc: 'Q is worth double its letter value.' },
  { id: 'inkwell', name: 'Inkwell', cost: 20, icon: 'I', desc: '+2 damage for every vowel in the word.' },
  { id: 'sharp-quill', name: 'Sharp Quill', cost: 25, icon: '!', desc: 'Rare letters (J Q X Z K) deal +2 damage each.' },
  { id: 'thesaurus', name: 'Thesaurus', cost: 30, icon: 'T', desc: 'Press T once per fight to swap your whole hand.' },
  { id: 'lexicon-lens', name: 'Lexicon Lens', cost: 20, icon: 'H', desc: 'Hints (H) are free and show your best word.' },
  { id: 'gilded-page', name: 'Gilded Page', cost: 20, icon: '$', desc: 'You earn +50% coins from words and wins.' },
  { id: 'ward-ink', name: 'Ward-Ink', cost: 25, icon: 'W', desc: 'Blocks the first 6 damage of every fight.' },
  { id: 'lucky-charm', name: 'Lucky Charm', cost: 20, icon: '★', desc: 'A bad word never breaks your combo.' },
];

export function relicById(id) {
  return RELICS.find((r) => r.id === id) || null;
}

export function unownedRelics(owned) {
  return RELICS.filter((r) => !owned.includes(r.id));
}
