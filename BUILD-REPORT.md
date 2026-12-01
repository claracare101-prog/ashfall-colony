# Ashfall Colony — builder handoff

Completed on 1 December 2026, before the requested 15:30 WIB handoff target. No commit, kit CLI command, bundle, check command, submission, payment or network fetch was performed by this builder.

## Files authored / rewritten

- `game/index.html`, `game/style.css`.
- All of `game/src/`: `config.js`, `random.js`, `input.js`, `world.js`, `player.js`, `resources.js`, `build.js`, `threat.js`, `hud.js`, `audio.js`, `drawing.js`, `sprites.js`, `render.js`, `shots.js`, `main.js`.
- Root `main.ts`, `serve.ts`, `shots.json`, `.gitignore`, `README.md`.
- `tests/smoke.py`, `scripts/capture.py`, and the four screenshot JPEGs.
- This report and the builder status appended to `PROGRESS.md`.
- `out/` and `out2/` are generated, ignored output directories. `PREP.md`, `opening-prompt.txt`, LICENSE and the vendor library were preserved.

## Game implemented

One-screen volcanic island survival with seeded scenery and fixed-step gameplay. Movement, jumping and crouching; finite wood, crystal and ashfruit nodes; gathering feedback; hunger and food; furnace construction, fuel and warmth; palisade construction and repair; escalating ember-wolf packs, pick combat, wolf drops, dawn resource recovery, day counter and score; pause, mute, help, game over and restart. Canvas-only art and WebAudio oscillator sound. No external assets or game network requests.

The four shot states are reproducible by `?shot=cover|night|build|danger&seed=1`. They harvest resources and build using the actual gameplay rules, then freeze the final frame. Gameplay input resumes them.

## Verification

- `node --check` passed for all 15 `game/src/*.js` modules and both root `.ts` entrypoints.
- Headless Firefox smoke script: **18 / 18 checks passed**, with no browser console or page errors. Actual keyboard movement, keyboard gathering, pause/resume, recipe spending, both structures, hunger restoration, fire warmth, night wolf spawns, reachable game over, restart, mute toggle, identical seeded replay and local-only requests passed. Results: `/tmp/ashfall-smoke-results.json`. Reproducible script: `tests/smoke.py`.
- `mkdir -p out out2 && MAKEFUN_OUTPUT_DIR=out node main.ts && MAKEFUN_OUTPUT_DIR=out2 node main.ts` succeeded. `diff -r out out2` exited 0 with no differences.
- Both dossier SHA-256 values: `718bf9bd5dd366fb5178d507c5c4dbea1113e6487f1ceddcd5250ac8962504db`.
- `dossier.json`: **953,436 bytes**. `game/`: **18 entries, 57,420 file bytes**.
- Network/source scan found no HTTP(S), WebSocket, fetch, XHR, worker, service-worker or external loader references under `game/`. No `Math.random`, Date or performance-clock gameplay state. Browser routed 17 requests to the local file map and none outside it.
- Vendor SHA-256 matches the kit copy: `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.

## Screenshots — each visually inspected

| File | Bytes | Visual verdict |
| --- | ---: | --- |
| `screenshots/1-cover.jpg` | 172,239 | PASS: bright amber day, player mid-gather, +2 ember pickup, wood/ember/food inventory, all three survival meters, lit furnace, two palisades and three visible wolves. |
| `screenshots/2-night.jpg` | 164,360 | PASS: moonlit ember night, glowing lava seams, lit furnace, a damaged palisade with 73/260 health and a three-wolf attack. |
| `screenshots/3-build.jpg` | 169,278 | PASS: affordable furnace preview, visible placement prompt, recipe menu, player beside crystals and already-built defenses. |
| `screenshots/4-danger.jpg` | 164,026 | PASS: 7 warmth, cold warning, player facing and moving toward fire, heat direction/distance indicator, visible lit furnace and night landscape. |

All four are valid **1280 × 800 JPEGs**, below **262,144 bytes**. They are unedited browser-rendered canvas JPEG exports, with no image compositing or postprocessing. The game-over screen was also visually checked at `/tmp/ashfall-gameover.jpg` and was not added as a fifth submission screenshot.

## Sandbox limitations and workarounds

- First requested call `git log --format=%B -1` returned `LICENSE: MIT`, since HEAD is the LICENSE commit. Before any write, the root was verified as `42ac2328e5409ce2f426e28d416660189f1dadf3`, with round `34431823`, and the exact full line appeared in a tool result: `makefun anchor 42ac2328e5409ce2f426e28d416660189f1dadf3 round 34431823`. No history was changed.
- Both cached Chromium binaries failed to launch because the sandbox denies required system operations. Headed Firefox under Xvfb failed to open its display. Headless Firefox worked.
- Patchright's installed Firefox evaluation path assumes Chromium and throws `_client` errors. Tests/captures therefore ran from the requested Patchright Python venv using the already installed Playwright Firefox driver. No installation or download was made.
- The sandbox denies binding `127.0.0.1:8080` (`EPERM`). Browser requests were fulfilled in process from the shipped files using route interception. The static server source passes syntax checks; a real listening server could not be tested here.
- Firefox's native audio backend hangs on AudioContext creation in this sandbox. The successful gameplay smoke run uses `?mute=1`, checks unmuting without opening the device, and leaves normal-game audio enabled. Audible playback could not be verified here.
- Full-page browser screenshot capture wrote the first real JPEG but stalled on return; final images use the identical full-frame 1280×800 game canvas via `toDataURL('image/jpeg', 0.88)`. These are real game renders and contain the complete HUD and world.

The parent still owns the sim-gate, final transcript handling, commits, bundle/check and submission.
