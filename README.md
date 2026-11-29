# Emberworks Sandbox

[![make.fun competition](https://make.fun/badge/best-physics-sandbox-game-20261129-0300.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300)
[![rank](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/Mahgal/best-physics-sandbox-game-20261129-0300/rank.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300)
[![reward](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/Mahgal/best-physics-sandbox-game-20261129-0300/reward.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300)

A tiny browser physics playground: drop crates, beams, wheels, balls and
rockets into a sunny yard, weld them into towers and cars, drive your
creations around, then knock everything down and start again.

The whole game is one self-contained page (`game/index.html`) with a
hand-rolled 2D rigid-body engine — gravity, impulse collisions, friction,
spin, welds and free-spinning wheel axles. It makes no network requests and
needs no build step or libraries.

## How to play

Open `game/index.html` in any desktop browser, or serve the folder with a
static file server of your choice.

- **Part tools** (top bar): pick Crate, Beam, Wheel, Ball or Rocket, then
  click the sky to drop that part in. Number keys `1`–`8` switch tools.
- **Drag**: grab any part with the mouse and fling it around.
- **Weld**: click two parts to fuse them rigidly. Welding a wheel to
  something else creates an axle instead, so the wheel keeps spinning.
- **Erase**: click a part to remove it.
- **Drive**: hold `A` / `D` (or arrow keys) to spin every wheel, and `W`
  to fire every rocket. `Space` pauses.
- **Blueprints**: one click builds a Scout Car, a Watchtower, a Canyon
  Bridge with a car on it, or a Rocket Sled facing a tower.
- **Gravity slider**: from floating zero-g to heavy crushing gravity.

Try this: weld a crate cabin and a rocket onto a beam chassis with two
wheels, drive it at a Watchtower, and see which one wins.

## Repository layout

- `game/index.html` — the complete game (markup, styles and engine inline).
- `screenshots/` — four renders of the game in action.
- `main.ts` — build entry: copies `game/` and `screenshots/` into the output
  directory (`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes
  `dossier.json` using the vendored helper.
- `vendor/makefun-game.ts` — the make.fun dossier library, used as-is.

## Building the entry

Requires Node 22. No dependencies to install:

```sh
node main.ts
```

This writes `game/`, `screenshots/` and `dossier.json` into the output
directory. The build is deterministic: running it twice produces identical
output.
