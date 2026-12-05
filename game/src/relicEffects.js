// Relic effects. One job: apply owned relics to a scored word and to coins.
// Scoring calls this; nothing else needs to know how a relic works.
import { isRare, isVowel } from './rareLetters.js';
import { relicById } from './relicCatalog.js';

export function hasRelic(state, id) {
  return state.player.relics.includes(id);
}

export function applyRelicScore(state, word, tiles, damage) {
  const notes = [];
  let out = damage;
  const letters = word.split('');

  if (hasRelic(state, 'silent-e') && word.endsWith('E')) {
    out += 4;
    notes.push('SILENT E +4');
  }
  if (hasRelic(state, 'plural-s') && word.endsWith('S')) {
    out += 3;
    notes.push('PLURAL S +3');
  }
  if (hasRelic(state, 'quill-q') && letters.includes('Q')) {
    out += 10;
    notes.push('QUILL OF Q +10');
  }
  if (hasRelic(state, 'inkwell')) {
    const vowels = letters.filter(isVowel).length;
    if (vowels > 0) {
      out += vowels * 2;
      notes.push(`INKWELL +${vowels * 2}`);
    }
  }
  if (hasRelic(state, 'sharp-quill')) {
    const rare = letters.filter(isRare).length;
    if (rare > 0) {
      out += rare * 2;
      notes.push(`SHARP QUILL +${rare * 2}`);
    }
  }
  return { damage: out, notes };
}

// Coins pass through Gilded Page: +50%, rounded down.
export function coinGain(state, base) {
  if (hasRelic(state, 'gilded-page')) return Math.floor(base * 1.5);
  return base;
}

export function relicNames(state) {
  return state.player.relics.map((id) => relicById(id)).filter(Boolean);
}
