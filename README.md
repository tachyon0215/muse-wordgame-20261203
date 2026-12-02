# Last Letter Reactor

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/tachyon0215/muse-wordgame-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/tachyon0215/muse-wordgame-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original word-chain game that runs entirely from static files in a desktop browser — no build step, no network requests.

## The wordplay at its heart

Every word you play must **start with the last letter of the word before it**: PLANET → **T**IGER → **R**IVER → **R**AINBOW → **W**ATER → **R**OCKET …

Two twists keep the chain tense:

- **Meltdown:** each accepted word shrinks your time for the next one — 12 seconds at first, then faster and faster down to 4 seconds. Run out of time and the Reactor shuts down.
- **ECHO bonus:** a word that starts *and* ends with the same letter (TENT, LEVEL, RIVER) scores **double** and buys back +2 seconds.

## Rules & controls

- Type a word and press **Enter** (or click PLAY WORD). Keyboard and mouse both work.
- Words must be at least 3 letters, in the game's built-in dictionary, and may not repeat.
- Every refusal tells you exactly why ("Must start with T…", "already in your chain…", "not in the dictionary…") and breaks your combo.
- Scoring: letter values (rare letters pay more) + length bonus; every 4 words in a row raises the combo multiplier.
- Press **R** on the shutdown screen to play again with a new starter word.

## Layout

- `game/index.html` — the page and its styling.
- `game/src/words.js` — the dictionary and starter words.
- `game/src/reactor.js` — the pure rules: chaining, scoring, echo, meltdown.
- `game/src/main.js` — screens, countdown, rendering, and the deterministic `?shot=start|play|end&seed=N` scenes used for the screenshots.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-game.ts` library (unchanged).

Play locally: `node serve.ts`, then open http://localhost:8080.
