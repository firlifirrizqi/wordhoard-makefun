# WORDHOARD — A Word-Deckbuilder Delve

[![Build a Word Game People Want to Play](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/firlifirrizqi/wordhoard-makefun/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/firlifirrizqi/wordhoard-makefun/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**WORDHOARD — A Word-Deckbuilder Delve**: 7-letter hands, 10 relics, 3-act campaign, 12 encounters, 3 bosses — spell words to strike, rare letters hit harder, draft your deck between delves.

You are a **Wordhoarder**, delving the ruins of the Lexicon, where words are weapons and treasure. Every encounter you hold 7 letter tiles; spell a word to attack. Rare letters (J/Q/X/Z) hit harder, long words build a combo, and a 7-tile word is a FULL HAND. Between encounters, draft new letters into your deck; between acts, spend coins on relics that change what your words do. Defeat **The Silent Editor** in Act 3 to reclaim **The Last Dictionary**.

## How it plays

- **Spell** with mouse clicks or by typing letters — click a tile (or type its letter) to add it to your word, click it again to take it back. **Enter** casts the word.
- **Damage** = letter values + length bonus + rare-letter bonus, × your combo multiplier (up to ×2). A full 7-tile word earns +15.
- **Enemies telegraph** their next move — strike, shield, steal a tile, heal — and act after every word you cast, so each word is a decision against a known threat.
- **Combo** rises with every valid word in a row; a word the lexicon rejects breaks it (unless you own the Lucky Charm).
- **Draft** 1 of 3 letters into your deck after every win. **Shop** between acts: 10 relics (Silent E, Quill of Q, Thesaurus, Ward-Ink, …) that change scoring, coins, hints, and defence.
- **Campaign**: 3 acts × 4 encounters, a boss at the end of each act — the Margin Fiend (steals tiles), the Censor Queen (bans a letter), the Silent Editor (hushes your words). Win the debrief with a grade S/A/B/C and a logbook of your best words.
- **Hint** (H, 2 coins) finds the longest word your hand can spell. **Thesaurus** (T, relic) swaps your whole hand once per fight.

## Systems

Word validation against a 3,119-word built-in lexicon (data file, no download) · Scrabble-style letter values · combo meter · full-hand bonus · deckbuilding (57-letter starting bag, draft, reshuffle) · enemy intents + boss specials · relic shop with 10 relics · campaign map (3 acts, 12 encounters, 3 bosses) · coins economy · debrief + best-words logbook + best-run memory · procedural WebAudio (no audio files) · deterministic `?shot=` scenes for screenshots.

## Play it

```sh
node serve.ts   # then open http://localhost:8080
```

No install, no network: static files under `game/`, vanilla canvas 2D.
