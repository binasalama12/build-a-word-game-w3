[![make.fun entry](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live rank](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w3/rank.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live reward](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w3/reward.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Morphforge

A One-Letter Forge word game on deep-teal seas. Start from a sea word and morph it
**one letter at a time** — every step a real word — until your chain of forged words
reaches a target. Morphforge's twist is **TWIN TARGETS**: every puzzle shows two target
words, and reaching *either* one completes the puzzle, so you can pick the nearer
harbour or switch course mid-chain.

## How to play

- Click a letter tile of the big word to choose its position, type a replacement letter
  (or click the A–Z strip), then press **ENTER** or the **FORGE** button.
- Each step scores the new letter's tile value (A=1 … Z=26) × (4 + step number).
  Solving pays +100 plus +5 per second left; finishing under par earns a **FORGED ★**.
- A bad forge (not a word in the game's list, or more than one letter changed) costs −3 seconds.
- **BACKSPACE** cancels a chosen letter, **SHIFT+P** pauses. One round lasts 75 seconds;
  puzzles grow from 4-letter to 5-letter waters as you solve more of them.

## Run it

Serve `game/` with any static server — `node serve.ts` works — and open `index.html`
in desktop Chrome. No build step, no network, no libraries: plain ES modules and a canvas.

`node main.ts` (with `MAKEFUN_OUTPUT_DIR` set outside the grader) hands the entry in:
it copies `game/` and `screenshots/` and writes the `dossier.json` the judge reads.
