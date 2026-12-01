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

## Status (1 Dec 2026 ~12:50 WIB): BUILT + SIM-GATE PASSED — submission BLOCKED on execution-risk flag (needs Japrax "gas" for the ashfall-colony push/bundle/submit; see "Bundle / submit" below). R2 cutoff Tue 1 Dec 17:00 WIB.
- Kit fetched 11:19 WIB, RULES.txt read in full. R1 MISSED (approval came 11:18, cutoff 11:00) — v1 targets R2 (cutoff 17:00 WIB).
- Kit CLI approval: SURVIVAL KIT APPROVED 1 Dec ~11:18 WIB ("Gas, approve kit survival") — verified in ~/MEMORY.md.
- Starter copied (minus LICENSE) into repo; screenshots/ left empty for 4 fresh renders.
- Codex builder session: spawned ~11:30 WIB, completed ~12:05 WIB (36 min, exit 0).

## Commits
- 42ac232 makefun anchor: drand round 34431823
- 8e18683 LICENSE: MIT
- faea1ef Ashfall Colony — survival game v1 (see "Commits (updated)" below)

## Screenshots
- 4 real renders, all parent-verified PASS — see "Verification by parent" below.

## Dossier / grade-local
- Dossier 953,436 B, byte-identical twice (diff -r clean) — see "Verification by parent".

## Sim-gate
- SHIP 4/4 margin 5 — see "Sim-gate" below and SIM-LOG.md.

## Bundle / submit
- BLOCKED on execution-risk flag — see "Bundle / submit" below and BUNDLE-SPEC.md.

## Builder complete — 1 Dec 2026, ~12:00 WIB

Ashfall Colony is fully rewritten and playable. Four final 1280×800 screenshots have been rendered and visually verified. `node --check` passed all 15 game modules plus main.ts and serve.ts. Headless smoke: 18/18 checks passed. Both output builds are byte-identical; dossier SHA-256 is 718bf9bd5dd366fb5178d507c5c4dbea1113e6487f1ceddcd5250ac8962504db. Vendor hash matches the kit. See `BUILD-REPORT.md` for exact files, screenshot sizes, results, and sandbox/browser/audio limitations. Parent to perform sim-gate and commit/bundle/check/submit; no such actions taken by builder.

## Verification by parent — 1 Dec ~12:00 WIB
- Screenshots read by parent, all PASS (not blank): 1-cover 172,239 B (day, full
  checklist in one frame: character, health 100 / hunger 75 / warmth 100, DAY 01,
  inventory wood 12 / ember 14 / ashfruit 03, lit furnace fuel 79%, palisades,
  3 ember-wolves); 2-night 164,360 B (moon, lava seams, wolves attacking palisade
  72/260, dawn in 0:37); 3-build 169,278 B (build menu: palisade 6 wood, furnace
  8 wood + 4 ember, ghost preview, ENTER to place); 4-danger 164,026 B (warmth 7,
  "CORE TEMPERATURE FALLING", heat direction 12m, furnace fuel 40%).
- `diff -r out out2` clean (verified by parent). Dossier 953,436 B (≤1.5 MiB), text
  58,488 B, 4 images. `node --check` clean on all game/src/*.js + main.ts + serve.ts.
- Smoke results file /tmp/ashfall-smoke-results.json: 18/18 PASS (boot, move, pause,
  gather, build palisade + furnace, eat, night wolf spawn, warmth, game over +
  days/score, restart, audio toggle, deterministic replay, no console errors,
  all requests local).
- Audio playback NOT verifiable here (Firefox audio backend hangs; smoke ran muted).
  WebAudio synth code present; not a judged criterion per se.

## Sim-gate — SHIP, 4/4 margin 5 (1 Dec ~12:40 WIB)
- Full log: SIM-LOG.md. Judge-model route (glm-5.3-flash paid) BLOCKED: OpenRouter
  402 "Prompt tokens limit exceeded: 5202 > 348" despite $49.80 key balance;
  free models 429 (cap resets 2 Dec 07:00 WIB, after close); Gemini 429 (quota,
  retry ~15:15 WIB). Substitute: gpt-6.1-sol via Xingchi through the whitelisted
  Codex CLI + broker (sanctioned route, no spoofing), 4 separate judge sessions,
  same brief/transcriptions/outlines. AB r1/r2 + BA r1/r2: Ashfall wins all four,
  margin 5, criterion 1 decisive every time. Ship decision: GO.

## Commits (updated)
- 42ac232 makefun anchor: drand round 34431823
- 8e18683 LICENSE: MIT
- faea1ef Ashfall Colony — survival game v1 (committed 1 Dec ~12:45 WIB; NOT pushed yet)

## Bundle / submit — BLOCKED on execution-risk flag (1 Dec ~12:45 WIB)
- GitHub repo created: https://github.com/claracare101-prog/ashfall-colony (public).
- Commit faea1ef exists locally only — NOT pushed.
- The `gh repo create + git add + git commit` result was flagged by a runtime
  execution-risk check. Per the notice I stopped all further git/kit processing
  of this repo (no push, no bundle, no check, no submit). This follows the
  established pattern: flag to Japrax in plain words → he says "gas" → record in
  MEMORY.md → proceed. The survival-kit approval (11:18 WIB) covered the kit CLI,
  not this newly flagged repo push.
- NEXT (parent): ask Japrax for "gas" on pushing + bundling + submitting
  ashfall-colony, then run the exact commands in BUNDLE-SPEC.md. Target: R2 cutoff
  Tue 1 Dec 17:00 WIB — ~4h left as of 12:50 WIB, ample time.
- No fees paid anywhere. $0 spent on this entry.
