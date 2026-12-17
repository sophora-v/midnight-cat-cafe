# 🐱 Midnight Cat Café — 3 cozy scenes, 29 differences, and cats that block your answers

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sophora-v/midnight-cat-cafe/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sophora-v/midnight-cat-cafe/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

**3 scenes · 29 differences (7+10+12) · 161-candidate random pool · 3 autonomous AI cats · 3 difficulty levels · dynamic weather (clear / light snow / heavy snow) · Santa gives a cat his hat · cats block your answers · tiered hints · timed Challenge mode (3 scenes back-to-back, 3 difficulties) · streaks, stars & best times · victory/failure art · original synthesized BGM per level · pure SVG, fully offline, no external assets.**

**深夜猫咪咖啡馆** — a cozy, healing spot-the-difference game built for the
[make.fun "Make the best spot the difference game" bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Three cats run a café that never closes — and they are alive. **Ginger** the
troublemaker, **Grey** the sleepyhead in his blue paw-print scarf, and the
**black night watch** with a gold crescent wander each level on their own:
walking, jumping on furniture, grooming, napping, keeping watch — in perfect
sync on both pictures. They greet (or squabble with) each other when they
meet, and a cat may even sit down in front of a difference and block it,
grinning, until it moves on. **Petting the cats is always free**, and each
cat answers in character: Ginger melts into hearts at every touch, the black
night watch mostly flicks an ear and glances away, and waking Grey earns a
grumpy 💢 hiss, a sleepy wander, then back to sleep.

## Three levels, 29 differences

On Normal difficulty the three levels hide **7 + 10 + 12 = 29 differences**.
Every game draws a fresh set at random from a candidate pool (46 / 61 / 54
per level — 161 in all), with a fixed easy/medium/hard mix, at least four to
five different kinds (colour change, disappearance, addition, tilt/offset,
size, count, detail — and one that only shows in the dark), every sub-scene
contributing, and never the same set twice in a row. Tap either picture where
they differ; both sides get a glowing ring and the counter ticks down.

1. **Midnight Cat Café** (7) — a gentle tutorial level in an explorable café.
   A soft task bar teaches you to **pet the cats, open the wardrobe, drawer
   and under the bed** (each pops up close in the centre of the screen),
   **step through the arched door** into a starry yard with a campfire that
   dies down and rekindles and a fish that leaps from the pond, and **switch
   the lights off** to find the star night-light that keeps glowing on one
   side only. The cats start split up — Ginger in the room, the night watch
   in the yard, Grey asleep in the wardrobe — and cross between places on
   their own, each with its own little brain (and naps in the wardrobe,
   drawer or under the bed). Ginger may paw the light switch off himself,
   demonstrates opening the furniture, and after your second find turns the
   lights off to hint at the glowing night-light. Wrong taps add 5 gentle
   seconds, and a puzzled ❓ pops up over Ginger's head (no cat moves).
2. **Christmas Eve** (10) — a snow-night town: a cosy bedroom, a glowing
   street, a market square with a huge tree and frozen fountain, a toy shop,
   and the night sky above. At a random moment Santa slips in and gives his
   hat to the nearest cat, who trots over to meet him; gift boxes are
   scattered at random when the game starts (fixed all game — open one for
   a confetti burst). Open the wardrobe, desk
   drawer and under the bed; switch the lights off to find the tabletop tree
   that keeps glowing on one side only. Snowfall is rolled per game and
   settles on cats who linger outdoors. This is the tense one: **4 wrong
   taps end the game** (hearts in the status bar).
3. **Spring Festival** (12) — a Chinese Spring Festival celebration: a
   lantern-lit living room with steaming tangyuan, red packets and a
   goods cabinet, a street of couplets, red lanterns and firecrackers, a
   stage where two lion dancers hop, blink and snap their jaws under a
   big 福 (tap them, or the big drum, for a bounce), and a bedroom with
   a red quilt and a full moon. Open the Spring Festival goods cabinet,
   the red-packet drawer and under the sofa; switch the lights off to
   find the pair of red lanterns that keeps glowing on one side only.
   Red packets are scattered at random (open one for a surprise burst of
   coins, candies and good luck), firecrackers crackle, and if you linger
   on the street the kids light the firework tube. Wrong taps add 5
   gentle seconds, like level 1.

## Difficulty tiers

🌿 **Easy** / 🐱 **Normal** / 🔥 **Hard**, picked on the level screen and
remembered between visits. Tiers change how many differences are drawn
(Easy 5/8/10, Normal 7/10/12, Hard 9/12/14), how many hints you get, and —
on level 2 only — how many wrong taps end the game (6 / 4 / 3). There is
deliberately no time-limit failure: the clock only feeds your best-time
records, kept per level and per difficulty, alongside up to ★★★ stars and
total play time. Winning — and running out of
chances on level 2 — each show a themed illustration of the three cats.

## How to play

- Click or tap either picture on a difference; both sides get a glowing ring.
- Tap any cat to pet it — hearts, a glance, a grumpy wake-up, each in its
  own synthesized voice. Petting never costs time or a heart.
- Explore freely: open furniture, walk through doors between sub-scenes,
  flip the light switch, stoke the campfire, tap the pond. Exploring never
  costs anything, and hints walk you to the right hiding place.
- 💡 Hint reveals the easiest remaining difference (Normal: 5 / 3 / 2 per
  level; Easy gives more, Hard fewer).
- Keyboard: arrows move the ring, Enter taps, `H` hint, `R` restart, `M`
  mute, `Esc` levels.
- English / 中文 toggle in the top bar. Each level has its own original
  background music, synthesized live with Web Audio — a light café pop, a
  music-box Christmas tune, and a dreamy Spring Festival lo-fi of warm
  electric piano and music box. No audio files.
- Works on desktop and phones (portrait stacks the pictures, landscape keeps
  them side by side), and fully offline: no external images, fonts, CDNs or
  runtime requests.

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

- All art is original and drawn in code: shared procedural-SVG renderers
  (`game/src/cafe.js`, `xmas.js`, `newyear.js`, hero cats in `cats.js`) draw
  both pictures from a single `DIFFS` table per level in `game/src/scene.js`,
  so the artwork and the click tolerance circles can never drift apart.
- The random draw is constructive, not rejection sampling: an exact
  backtracking search with forward checking enforces the difficulty quotas,
  place coverage, type spread, the fixed "dark" difference and a minimum
  separation between chosen differences.
- 600×450 logical canvas per picture; taps are converted from screen
  coordinates, so scaling, scrolling and rotation keep hit-testing exact.
- Pointer Events unify mouse, touch and pen; markers are positioned in
  logical coordinates and stay glued to their difference at any size.
- Sound and music are synthesized with Web Audio; the cats' living behaviour
  (wandering, naps, encounters, blocking) runs on per-cat state machines
  shared by both pictures.

## License

MIT — see [LICENSE](LICENSE).
