# makefun-snowcap-market-spot

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/cookie1122357/makefun-snowcap-market-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/cookie1122357/makefun-snowcap-market-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Entry for *Make the best spot the difference game* on make.fun.

**Snowcap Market** is a complete spot-the-difference game that plays
offline in a desktop browser. Two near-identical pictures of a snowy
winter market at dusk sit side by side; click a difference on either
picture to ring it in green. The counter always shows how many remain.

- Three levels that raise the hunt: 8, then 10, then 12 differences
  (a moon that fills in, a clock that jumps, chimney smoke that vanishes,
  one dark window, a pine-top star swapped for a bauble, a string-light
  bulb, a roof cat that slips away, repainted awning stripes, a drinks
  sign that changes its menu, a lantern that changes colour, a snowman
  who swaps his scarf, an escaped balloon, a gift box, a wreath bow)
- A rich hand-painted scene, drawn entirely in code on canvas: aurora
  sky, snowy peaks, a clock tower, a lamplit inn, a decorated pine,
  string lights, three market stalls with jars, oranges, toys and
  lanterns, shoppers, a sled, a snowman and falling snow — no image
  files, no network requests
- Timer with real pressure (wrong clicks cost 5 seconds), a pulsing
  golden hint ring, score with time bonus, mistake count, progress
  dots, synthesized WebAudio chimes, win overlay and restart;
  keyboard: H hint, R restart, 1–3 level

Play it by serving `game/` with any static HTTP server and opening
`index.html`. `main.ts` (Node 22) hands the entry in: it copies `game/`
and `screenshots/` to `/output` and writes `dossier.json` with
`buildDossier` from `vendor/makefun-game.ts`.

Source layout, one job per file: `game/src/levels.js` (levels and
difference coordinates), `game/src/scene.js` (the market painter, with
each difference as a switchable element), `game/src/game.js` (rules,
timer, clicks, HUD), `game/src/audio.js` (synthesized sound effects).
