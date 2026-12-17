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

## Source overview

### 1. Project overview

An original cozy exploration game in HTML, CSS, JavaScript and SVG: three
themed levels (midnight café, Christmas town, Spring Festival), each a
spot-the-difference pair of pictures with explorable sub-scenes, clickable
objects and three autonomous cats. No engine, no external assets.

### 2. Core architecture

- **One picture, many scenes** — each level is a set of linked places
  (rooms, street, square, stage, sky) plus close-up popups (wardrobe,
  drawer, under the bed/sofa); both pictures always show the same place.
- **Spot-the-difference system** — one `DIFFS` table per level
  (`game/src/scene.js`) drives both the SVG rendering and the click
  tolerance circles, so art and hit-testing cannot drift apart. Each game
  draws its differences constructively (exact backtracking search) from a
  161-candidate pool with difficulty quotas, type spread, place coverage,
  a fixed "only visible in the dark" difference and minimum separation.
- **Object interaction** — furniture, doors, light switches, gifts, red
  packets, firecrackers, the drum and the lion dancers are tappable and
  never count as mistakes; a soft gold halo marks what can be touched.
- **Cat behaviour system** — three per-cat state machines (`game/src/cats.js`)
  shared by both pictures: wander, jump on furniture, groom, nap (including
  inside furniture), keep watch, cross between places, meet and react to
  each other. Cats help and hinder: a cat passing an unfound difference may
  pop a small "?" bubble (a gentle hint, no hint spent), Ginger may paw the
  light switch off to reveal the glowing night-light difference, and a cat
  may sit grinning in front of a difference and block it until petted or it
  moves on (levels 2–3 only, never the last or the dark difference).
- **Level system** — three levels, three difficulty tiers (difference
  count, hints, level-2 hearts), a guided Full Experience run
  (level 1 → 2 → 3 → free explore) and a timed Challenge mode (three
  levels back-to-back, per-level countdown by difficulty).
- **State management** — one game state per session with timer isolation
  (stale timers from a previous game are cancelled on restart/level change);
  best times, stars, total play time, Full Experience progress and
  Challenge bests persist separately in `localStorage`, degrading gracefully
  when storage is unavailable.

### 3. Technical implementation

- **SVG art, almost no external images** — every scene, cat and settlement
  illustration is procedural SVG drawn in code (`cafe.js`, `xmas.js`,
  `newyear.js`, `cats.js`); shared gradients/defs, no image files.
- **JavaScript** manages differences, interaction, state and cat behaviour;
  Pointer Events unify mouse/touch/pen; taps convert from screen to the
  600×450 logical canvas so scaling and rotation keep hit-testing exact.
- **CSS responsive layout** — desktop side-by-side pictures, phone portrait
  stacked, landscape side by side; intro page fits phone and desktop.
- **Node reuse over full redraws** — cat movement updates existing SVG
  nodes' `transform`; per-frame attribute writes are cached/diffed
  (measured 78 → 0.8 writes/frame in headless Chromium at 390×844;
  real-device frame rates not measured). Full scene rebuilds happen only
  on scene switches.
- **Offline, local resources only** — no external images, fonts, CDNs or
  runtime requests; music and voices are synthesized with Web Audio.

### 4. Design focus

Warm, healing and unhurried: exploring and petting cats never cost
anything, mistakes are gentle except level 2's hearts, hints are tiered
(wide ring first, precise ring second), and the cats' personalities —
helpful, sleepy, proud, occasionally mischievous — carry the game.

### 5. Verification status

Actually run in Chromium (desktop + 390×844 device emulation), not just
code review:

- Syntax/parse and zero console errors across levels; zero external
  requests observed (offline claim).
- Difference pool audit: all 161 candidates verified to change the picture,
  coordinates in bounds, click radius ≥ 30 logical px, dark difference
  only visible with lights off; repeated random draws checked for count,
  quotas, coverage, no duplicates.
- Hit-testing: all differences clickable to completion per level; hint
  rings target unfound differences; misclick cooldown, tiered hints,
  numbered found-markers verified.
- Mobile layout: portrait stacking, no horizontal overflow, compact level
  cards, intro page on phone and desktop.
- Challenge mode: entry, three difficulties, countdown, timeout failure,
  retry, level-1 completion and chaining into level 2 (15/15 checks).
- Cat question-bubble hint: forced-trigger check, bubble on both pictures,
  hint count unchanged.
- Official make.fun check: 16 passed, 0 failed.

Not yet verified: real-device touch feel and vibration, a full three-level
Challenge/Full Experience completion run end to end, and real-phone frame
rates. These are pending, not claimed as passed.

## License

MIT — see [LICENSE](LICENSE).
