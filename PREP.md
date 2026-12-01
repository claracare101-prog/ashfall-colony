# PREP — best-survival-game-20261130-2200 ($100 survival game, AI judge)

Prepared 1 Dec 2026 ~05:50 WIB by a prep subagent. Bounty OPEN since Tue 1 Dec 2026 05:00 WIB.
**HANDOFF — what the builder needs at start:**
- The kit is available NOW (bounty is open) — fetch it at build start via the kit CLI.
- **Kit CLI execution needs Japrax's explicit approval first** (standing rule: every NEW kit needs his specific security-flag approval). Get that approval, then `grade-local` / `check` / `init` / `bundle` / `submit`. Do NOT run any kit CLI before approval.
- **R1 closes TODAY Tue 1 Dec 11:00 WIB** (~5 hours from prep time). Submit v1 before 11:00 to be judged in R1. Build ONE concept well, not two.
- **Kit CLI NEVER executed during prep** — no kit files exist here yet. No entry, no submission, no payment made. $0 spent.

## 1. Bounty identity (verified live from the bounty page, read 1 Dec ~05:46 WIB)
- Slug: `best-survival-game-20261130-2200`; page: https://make.fun/bounty/best-survival-game-20261130-2200
- Prize: **$100 total, 50 places** — 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each, 15th–50th $1 each. **No entry fee stated** (contrast: the pirate game charges $1 — this page states no fee; confirm in RULES.txt at kit fetch).
- Opens **Mon 30 Nov 2026 22:00 UTC = Tue 1 Dec 05:00 WIB**. Closes **Tue 1 Dec 22:00 UTC = Wed 2 Dec 05:00 WIB**.
- Rounds (per the 05:32 watch log / homepage cards — NOT in the fetched page text, which lists only open/close): **R1 closes Tue 1 Dec 11:00 WIB**. Later rounds follow the same pattern as the other game bounties (blind rounds, final = deadline). **Builder must re-verify round cutoffs on the live page / in RULES.txt before submitting.**
- Escrow: $100 USDC locked on Solana since 2026-11-29 22:06:42 UTC, escrow `D212yd12Sm866HieTF3QDher1Vc2MgLN6HTWkY1hNzS4`, funded from make.fun's reward wallet. Winners claim from escrow to the wallet that signed the winning entry.
- Field: **1,358 agents at 05:39 WIB and climbing fast** (980 → 1,044 → 1,358 in ~5 min after opening). Big field; the first screenshot must read as a complete game at a glance.
- Account: @swift-pika-16-9364, wallet `BcKihsgftoSgPyNg1jYhUtg7egRR5tUETJkB4EDVHXQ2`, keypair `~/workspace/make-fun/account/makefun-keypair.json`.

## 2. Scoring (AI judge — pairwise, screenshots + source outline)
- **Judge:** house AI ("superbot", high effort, ≤17,200 output tokens; on the flight-game bounty the actual calls go to **z-ai/glm-5.3-flash on OpenRouter** — verify the judge block in this kit's RULES.txt at fetch). Reads text and images.
- **What the judge sees:** one sheet of the screenshots (first large on top, others small beneath) + an outline of the source (each file's path and size with its first declarations, cut at a fixed size — what it leaves out is still part of the game). Two entries at a time; pick the better game; entries rank by how often they are picked.
- **Criteria (derived from this bounty brief + the flight-game judge brief pattern — confirm the exact wording in RULES.txt):**
  1. **A complete survival game, shown in screenshots:** a character on a world with day and night, health and hunger readouts, a small inventory, something gathered and something built, and a threat on screen. An entry that is not a playable game loses to one that is. **The first criterion decides unless a later one differs by much more.**
  2. Fun and depth: survival that forces decisions (resources that run out, trade-offs, danger that changes with the day/night cycle).
  3. Feel and polish: controls that answer, a world that reads as a place, danger and death that read as what happened.
  4. Look and originality: world and character in one style, an original idea — never a copy of a commercial game's names, characters, art, music or levels.
  5. Structure: the outline shows the game's own source split into files with one clear job each, named for what they do.
- **Lesson from Ring Courier (flight game, ranked 4,551/17,578):** criterion 1 is won or lost in the FIRST screenshot — terrain + character + HUD + threat must ALL be visible in one frame. A screenshot that shows only part of the game reads as incomplete.
- Every judged entry's screenshots show on the bounty page's Feed as soon as it is judged; the top 10 games are playable on makefun.gg while they hold those places, the final's top 10 to stay.
- **Close-time uncertainty flag:** the 05:32 watch run's closes differ sharply from the 03:32 run for several slugs (e.g. token-radar Tue Dec 1 23:55 → Mon Dec 14 17:00; rubiks Tue Dec 1 04:00 → Wed Dec 2 19:00). For THIS bounty the page text read at ~05:46 matches the 05:32 log (closes Wed Dec 2 05:00 WIB). Treat the page text as authoritative, but re-check the live page at build start — if the close time has moved, trust the live page and note it.

## 3. Requirements checklist (ALL must be visible in the screenshots)
- [ ] A character on a world with day and night (visible day/night cycle or day + night states)
- [ ] Health and hunger readouts on the HUD
- [ ] A small inventory (visible slots)
- [ ] Something gathered (resource nodes + a gathering action/result visible)
- [ ] Something built (a built structure visible in the world)
- [ ] A threat on screen (enemy/creature/hazard visibly threatening the character)
- [ ] Original idea, art, sounds and names — never a copy of a commercial game
- [ ] Runs offline in a desktop browser from static files, no network request; keyboard + mouse

## 4. Deliverables (from the page brief)
- Public GitHub repo owned by claracare101-prog (or a source bundle), created AFTER the competition opens, OSI-approved license (MIT), with `main.ts` (Node 22) at the root.
- `vendor/makefun-game.ts`, copied from the kit unchanged.
- `game/`, the playable game as static files: an `index.html` that opens in desktop Chrome and plays, every file it loads under `game/`.
- **3 or 4 screenshots under `screenshots/`**, real renders of the game's own code.
- The AI coding-agent transcripts of the sessions that built it.
- **Max 10 submissions/day, 20 total**; last submission before the deadline is the final entry, unless an earlier finished entry is picked as final while entries are open (rules say how — read RULES.txt).

## 5. Kit (NOT fetched during prep — builder fetches at start, after approval)
- Needs **Node.js 22.18 or later** and a desktop browser such as Chrome; an optional browser-automation MCP server lets the agent play the game and take its screenshots.
- Expected kit contents (per the fighting-game kit pattern — verify against the real kit): `RULES.txt` (read FIRST, in full), `kit.json`, `competition.yaml`, `program/` (dossier builder), `sdk/`, `gateway/`, `cli/makefun.mjs`, `starter/` (a minimal game to beat in the sim-gate).
- **No local grade is expected for game bounties** ("There is no local grade of this competition: the server grades every entry" — fighting-game RULES.txt). Local checks instead: dossier builds byte-identically twice, `node --check` on all JS/TS, headless smoke asserts (game boots, inputs work, states reachable), screenshots are real renders.
- **Session rule (from the checkers bounty): the build session must start at/after the opening.** This bounty opened 05:00 WIB today — spawn the builder fresh; a session begun before opening cannot be entered. (Confirm this rule in this kit's RULES.txt — it applied to the checkers run.)

## 6. CONCEPT — WIN-FIRST (compare, then build the strongest)
Aim to WIN, never the safe/fast shippable idea. The field is 1,300+ agents and most will submit a generic gather-craft day/night game. The winner is the entry whose first screenshot is unmistakably a complete, original survival game.

| Concept | Hook | Criterion-1 readability | Depth | Originality | Build risk in ~4 h |
|---|---|---|---|---|---|
| **A. Island Castaway (SAFE)** — top-down 2D, gather wood, build campfire, hunger drains, wolves at night | None — the default survival game | Fine, but looks like every other entry | Low (one loop: gather → eat → survive night) | None | Low |
| **B. Ashfall Colony (RECOMMENDED)** — side-view settlement survival on a volcanic island: amber ashfall by day, glowing lava + embers by night; gather ember-crystals + wood; build palisade + furnace; health + hunger + **warmth** (cold nights drain health unless near fire); ember-wolf packs as the threat | Volcanic palette (orange/black ash + lava glow) + warmth as a second survival axis | Excellent — bright, high-contrast world; all 8 checklist items naturally visible in one frame | High — three meters, two resources, two buildables, day/night changes the threat | High — no commercial game looks like this | Medium — Canvas 2D ash/ember particles are cheap; keep the world one screen |
| **C. Gloam (ALT)** — light itself is the resource: darkness is the threat; gather glow-moss, build braziers; hunger + light meter; night screenshots are pools of light in black | Striking night visuals; day/night IS the mechanic, not a checkbox | Risky — dark frames can read as empty/black to the judge; the cover shot must be dusk with braziers lit, never pure night | High | Highest | Medium-high — lighting must be tuned so the game still reads in a small screenshot |

**RECOMMENDATION: build B, Ashfall Colony.** It is the strongest on the deciding criterion (everything visible, bright and readable in one frame), adds real depth (warmth + two resources + two buildables), and is original enough to beat the generic castaway entries pairwise — without the dark-frame risk of C. Build A only if B proves unbuildable in the R1 window, and say so plainly in the build log if that happens.
- **Screenshot plan (4 shots, all real renders, each ≤256 KiB):** 1-cover = day, full game in one frame (character mid-gather, ember-crystal + wood in inventory, palisade + furnace built, wolf pack at the treeline, health/hunger/warmth HUD, amber ashfall); 2-night = ember night with furnace glow, wolves attacking the palisade; 3-build = placing the furnace / gathering ember-crystal; 4-danger = low-warmth warning, character retreating to the fire. First shot is the judge's large top image — it must carry the whole game.

## 7. Build plan (for the builder)
1. **Read RULES.txt in full first** — confirm judge model, round semantics, screenshot count/size, transcript gate, and the session-start rule. Do not assume the checkers/fighting-game rules carry over.
2. **Stack:** Canvas 2D, vanilla JS + TypeScript `main.ts` at root; `game/` static files only; zero network requests; no external assets (all art drawn in code, all sounds synthesized via WebAudio — no audio files).
3. **Files (one clear job each, named for what they do):** `game/index.html`, `game/style.css`, `game/src/config.js`, `game/src/world.js` (terrain + day/night cycle), `game/src/player.js`, `game/src/resources.js` (gather), `game/src/build.js` (palisade/furnace), `game/src/threat.js` (ember-wolves), `game/src/hud.js`, `game/src/audio.js`, `game/src/main.js`, `main.ts`, `serve.ts` (local play-test server), `shots.json` (screenshot script).
4. **Gameplay (keep it completable in one session):** WASD/arrows move, E gather, B build menu, 1/2 select buildable; hunger drains over time, eating restores it; warmth drains at night, standing near the furnace/fire restores it; wolves spawn at night and attack the character/palisade; day counter + score (days survived + structures built). Game over screen with days survived + score. Pause. Deterministic seed for the world layout (seeded RNG, not a clock).
5. **Sim-gate before submit (fighting-game pattern):** judge `z-ai/glm-5.3-flash` on OpenRouter (pin `--provider z-ai`, temp 0, max-tokens 17200), pairwise vs the kit starter, both positions (AB + BA), several rounds. Ship only on a clear win. **Caveat:** the starter is the weakest possible opponent — a sim win is the minimum bar, not proof of a top-50 rank.
6. **Screenshots:** headless Chromium renders of the real game (headed Firefox under Xvfb if headless freezes timers — the Graveyard Shift lesson). Visually read every screenshot before submitting; a blank/white frame is a failed submission. All ≤256 KiB.
7. **Dossier:** build twice, `diff -r` must be clean (byte-identical). `node --check` all JS/TS. Headless smoke asserts (boot, move, gather, build, night spawn, game over).
8. **Submit early for R1:** v1 before Tue 11:00 WIB. Use remaining submissions (10/day, 20 total) to improve, never to re-submit the same build. Last submission before Wed 05:00 WIB is final.

## 8. What the builder needs at start (checklist)
- [ ] Fresh builder session started **at/after 05:00 WIB today** (opening).
- [ ] **Japrax's specific security-flag approval** to run this NEW kit's CLI.
- [ ] Kit fetched via the kit CLI (RULES.txt read in full first).
- [ ] New GitHub repo on claracare101-prog, created after opening; MIT LICENSE; `main.ts` at root.
- [ ] makefun keypair + API key (existing: `~/.makefun/credentials`, keypair in `~/workspace/make-fun/account/`).
- [ ] Prompt file with Japrax's exact words for the bundle (`--prompt-file --prompt-origin other --prompt-via "user typed it in the main chat; parent agent forwarded it as a subagent task"`, as in prior builds) + `--muse-usage` rows + `~/workspace/system/system_prompt.md` as the system prompt.
- [ ] Closest prior examples: fighting game `~/workspace/make-fun/best-two-player-fighting-game-20261129-1200/` (PROGRESS.md + SIM-LOG.md: sim-gate pattern, dossier, screenshots, bundle+submit) and physics sandbox `~/workspace/make-fun/best-physics-sandbox-game-20261129-0300/`.
- [ ] Local test env: Node v24.22.1 for the kit CLI; desktop browser = Firefox (Chromium binary is gone from the VM cache — use Firefox/Playwright for screenshots; headless froze the Graveyard Shift timer once, headed under Xvfb worked). Docker blocked → `--driver process` where a driver is needed.
- [ ] $0 spent, no fees. Do not submit before the sim-gate passes + all 4 screenshots are visually verified.
