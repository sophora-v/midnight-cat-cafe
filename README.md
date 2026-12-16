# 🐱 Midnight Cat Café — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sophora-v/midnight-cat-cafe/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sophora-v/midnight-cat-cafe/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

**深夜猫咪咖啡馆** — a cozy spot-the-difference game built for the
[make.fun "Make the best spot the difference game" bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Three cats run a café that never closes. Every scene hides **7 differences**
between two near-identical pictures — tap either side where they differ.
**3 scenes · 21 differences · 3 hints per scene.** Wrong taps add 5 seconds,
and the cats are judging you.

## Scenes

1. **Midnight Cat Café** — pendant lamps, a moonlit window, a sleeping cat on the counter.
2. **Dawn Bakery Window** — bread shelves and a striped awning at sunrise.
3. **Moonlit Tea Garden** — bamboo, paper lanterns and fireflies.

Each scene mixes 2 easy, 3 medium and 2 hard differences across seven kinds:
colour change, disappearance, addition, tilt/offset, size, count and detail.

## How to play

- Click or tap either picture on a difference; both sides get a glowing ring.
- Find all 7 to finish the scene and earn up to ★★★.
- 💡 Hint reveals the easiest remaining difference (3 per scene).
- Keyboard: arrows move the ring, Enter taps, `H` hint, `R` restart, `M` mute, `Esc` levels.
- English / 中文 toggle in the top bar. Sound is synthesized with Web Audio — no audio files.
- Works on desktop and phones (portrait stacks the pictures, landscape keeps them side by side).

## Run it

No build step and no network needed — the game is static files under `game/`:

```sh
node serve.ts        # then open http://localhost:8080  (?lang=zh for Chinese)
```

Or open `game/index.html` directly in a desktop browser.

Hand in / verify the entry bundle (Node 22.18+):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-game.ts` (copied unchanged
from the official kit).

## How it's made

- All art is original and drawn in code: one shared procedural-SVG renderer
  (`game/src/scene.js`) draws both pictures from a single `DIFFS` table, so the
  artwork and the click tolerance circles can never drift apart.
- 600×450 logical canvas per picture; taps are converted from screen
  coordinates, so scaling, scrolling and rotation keep hit-testing exact.
- Pointer Events unify mouse, touch and pen; markers are positioned in
  logical coordinates and stay glued to their difference at any size.
- No external images, fonts, CDNs or runtime requests — fully offline.

## License

MIT — see [LICENSE](LICENSE).
