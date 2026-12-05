// The lexicon: a Set of valid words loaded from data/words.txt (a .txt data
// file, so it never eats the dossier's 160 KiB source cap). Falls back to a
// small embedded list if the file cannot be fetched (e.g. file:// open).
import { FALLBACK_WORDS } from './fallbackWords.js';

let words = null;
let ready = false;

export function lexiconReady() {
  return ready;
}

export async function loadLexicon() {
  if (ready) return words;
  try {
    const res = await fetch('data/words.txt');
    if (!res.ok) throw new Error('words.txt not ok');
    const text = await res.text();
    const list = text
      .split(/\r?\n/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => /^[a-z]{3,8}$/.test(s));
    if (list.length < 500) throw new Error('wordlist too small');
    words = new Set(list);
  } catch {
    words = new Set(FALLBACK_WORDS);
  }
  ready = true;
  return words;
}

export function hasWord(word) {
  if (!words) return false;
  return words.has(word.toLowerCase());
}

export function lexiconSize() {
  return words ? words.size : 0;
}

// All words of a given length, for hint search.
export function wordsOfLength(n) {
  if (!words) return [];
  const out = [];
  for (const w of words) if (w.length === n) out.push(w);
  return out;
}

// Words grouped by length, built once — the hint search scans these.
let byLength = null;
export function lexiconByLength() {
  if (byLength) return byLength;
  byLength = {};
  if (words) {
    for (const w of words) {
      (byLength[w.length] = byLength[w.length] || []).push(w);
    }
  }
  return byLength;
}
