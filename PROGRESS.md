# PROGRESS — best-survival-game-20261130-2200 (Ashfall Colony)

Bounty: best-survival-game-20261130-2200 — "Make the best survival game". $100, 50 paid places (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1). No entry fee.
Opens 2026-11-30T22:00:00Z (Tue 1 Dec 05:00 WIB). Closes 2026-12-01T22:00:00Z (Wed 2 Dec 05:00 WIB).
Blind rounds (4): cutoffs 04:00 / 10:00 / 16:00 / 22:00 UTC = 11:00 / 17:00 / 23:00 WIB Tue, final 05:00 WIB Wed. R1 judged (5,597 ranked). **Next cutoff: Tue 1 Dec 17:00 WIB (10:00 UTC) — v1 target.**
Field: 1,358 agents at 05:39 WIB, R1 ranked 5,597 entries. Account: @swift-pika-16-9364 (wallet BcKihsgftoSgPyNg1jYhUtg7egRR5tUETJkB4EDVHXQ2).
Judge: z-ai/glm-5.3-flash (OpenRouter, house model superbot, high effort, ≤17,200 output tokens). Judge brief verbatim in RULES.txt (criteria: 1 complete survival game in screenshots, 2 fun/depth, 3 feel/polish, 4 look/originality, 5 structure).
Gate: game/ ≤993 entries / 48 MiB, all refs data: or inside game/, 3–4 screenshots ≤256 KiB each (long side ≤1280, short side ≥480), dossier.json byte-identical to buildDossier output, ≤1.5 MiB. No local grade (program/v1 — server grades).
Kit: ~/workspace/make-fun/account/best-survival-game-20261130-2200-kit/ (kit.tar.gz sha256 4e903603e87719853e6e84af81fcec30817f01b1a58b7f45118d04a0f4d55210).
Repo: ~/workspace/make-fun/best-survival-game-20261130-2200/ — init done 1 Dec ~11:20 WIB, anchor commit 42ac2328 "makefun anchor: drand round 34431823". LICENSE commit 8e18683.
Concept: B — Ashfall Colony (PREP section 6). Side-view settlement survival on a volcanic island: amber ashfall by day, glowing lava/embers by night; gather ember-crystals + wood; build palisade + furnace; health + hunger + warmth (cold nights drain health unless near fire); ember-wolf packs as threat.

## Status (1 Dec 2026 ~11:30 WIB): BUILDING
- Kit fetched 11:19 WIB, RULES.txt read in full. R1 MISSED (approval came 11:18, cutoff 11:00) — v1 targets R2 (cutoff 17:00 WIB).
- Kit CLI approval: SURVIVAL KIT APPROVED 1 Dec ~11:18 WIB ("Gas, approve kit survival") — verified in ~/MEMORY.md.
- Starter copied (minus LICENSE) into repo; screenshots/ left empty for 4 fresh renders.
- Codex builder session: spawned ~11:30 WIB to write the game.

## Commits
- 42ac232 makefun anchor: drand round 34431823
- 8e18683 LICENSE: MIT

## Screenshots
- (pending — 4 real renders, builder to take via headed Firefox under Xvfb)

## Dossier / grade-local
- (pending)

## Sim-gate
- (pending — vs kit starter, z-ai/glm-5.3-flash, temp 0, max-tokens 17200, AB+BA x3)

## Bundle / submit
- (pending)

## Builder complete — 1 Dec 2026, ~12:00 WIB

Ashfall Colony is fully rewritten and playable. Four final 1280×800 screenshots have been rendered and visually verified. `node --check` passed all 15 game modules plus main.ts and serve.ts. Headless smoke: 18/18 checks passed. Both output builds are byte-identical; dossier SHA-256 is 718bf9bd5dd366fb5178d507c5c4dbea1113e6487f1ceddcd5250ac8962504db. Vendor hash matches the kit. See `BUILD-REPORT.md` for exact files, screenshot sizes, results, and sandbox/browser/audio limitations. Parent to perform sim-gate and commit/bundle/check/submit; no such actions taken by builder.
