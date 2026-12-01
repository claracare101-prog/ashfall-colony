# Handoff to parent — push + bundle + check + submit Ashfall Colony

Target: R2 cutoff Tue 1 Dec 17:00 WIB. State as of 1 Dec ~12:50 WIB: repo
https://github.com/claracare101-prog/ashfall-colony exists (public, empty on the
server); commit faea1ef exists LOCALLY only; nothing pushed, no bundle, no submit.
Sim-gate PASSED 4/4 margin 5 (SIM-LOG.md). $0 spent.

## 0. FIRST: get Japrax's "gas" for this repo

The `gh repo create + git add + git commit` result was flagged by a runtime
execution-risk check. Per the notice, all further git/kit processing of this repo
stopped. Established pattern: flag to Japrax in plain words → he says "gas" →
record the approval line in ~/MEMORY.md → proceed. The 11:18 WIB survival-kit
approval covered the kit CLI, NOT this newly flagged repo push. Do NOT run steps
1–5 until he says gas for ashfall-colony.

## 1. Push + full SHA

```sh
cd ~/workspace/make-fun/best-survival-game-20261130-2200
git add -A && git commit -m "Sim-gate log, bundle spec, progress update"
git push -u origin main
git rev-parse HEAD   # full 40-char SHA — submit needs this, not the short hash
```

Commit on disk: faea1ef "Ashfall Colony — survival game v1" (game/, main.ts,
serve.ts, shots.json, screenshots/, vendor/, README.md, tests/, scripts/,
BUILD-REPORT.md, SIM-LOG.md, PROGRESS.md, PREP.md, opening-prompt.txt, LICENSE,
.gitignore, .makefun/freshness.json). out/ + out2/ + __pycache__/ are gitignored.

## 2. Muse-usage rows (attach AFTER this subagent's turn ends)

A Muse subagent cannot attach its own rows — they are written only once its run
completes. Query muse.db for the sessions the bundle discovers (it will list them;
at minimum these two):

- This subagent: 2c4d91b3-bc7c-4cb9-bdf6-574d6fb41c61
- Parent (main agent): afa81acb-97cf-4c73-aaab-d408536d0305
- Possibly the prep subagent that wrote PREP.md (bundle summary will name it if
  it pulls that session in — same pattern as the fighting game, which pulled 8
  Muse-app sessions including unrelated siblings).

Query (page with LIMIT 200 OFFSET 0/200/… — the db tool caps at 200 rows):

```sql
SELECT agent_id, message_id, created_at, input_tokens, output_tokens
FROM agent.agent_message_token_usage
WHERE agent_id IN ('2c4d91b3-bc7c-4cb9-bdf6-574d6fb41c61',
  'afa81acb-97cf-4c73-aaab-d408536d0305')
ORDER BY agent_id, created_at;
```

Append each row to muse-usage.jsonl as one JSON object per line, WITHOUT a model
column from the join, appending "model": "ipnext/avocado-5.17-v2":

```json
{"agent_id": "...", "message_id": "...", "created_at": 1795952416, "input_tokens": 465290, "output_tokens": 8663, "model": "ipnext/avocado-5.17-v2"}
```

## 3. Bundle (from the repo dir)

KIT=~/workspace/make-fun/account/best-survival-game-20261130-2200-kit

```sh
node $KIT/cli/makefun.mjs bundle --repo . --out bundle.tar.gz --mcp none \
  --provider meta --model muse-spark-1.3 --effort default --harness muse-app \
  --system-prompt ~/workspace/system/system_prompt.md \
  --prompt-file opening-prompt.txt --prompt-origin other \
  --prompt-via "user typed it in the main chat; parent agent forwarded it as a subagent task" \
  --muse-usage muse-usage.jsonl
```

Confirm the summary says usage rows attached to ALL Muse-app sessions the bundle
found (not 0 for any). If it reports 0 for a session, that session's rows are not
written yet — do not submit until all attach. The Codex builder sessions are
discovered from ~/.codex/sessions (rollouts with cwd = this repo); the bundle
should find them automatically. opening-prompt.txt contains Japrax's exact words
"Gas, approve kit survival".

## 4. Pre-submit check

```sh
node $KIT/cli/makefun.mjs check --help   # confirm exact flags first
node $KIT/cli/makefun.mjs check --repo . --bundle bundle.tar.gz
```

The fighting game pre-submit check read: 15 passed, 0 failed, 7 skipped,
3 checked at submission. Do not submit on a failing check.

## 5. Submit (before 17:00 WIB Tue 1 Dec)

```sh
node $KIT/cli/makefun.mjs submit --competition best-survival-game-20261130-2200 \
  --source . --commit <FULL 40-char SHA from step 1> --bundle bundle.tar.gz \
  --title "Ashfall Colony" \
  --keypair ~/workspace/make-fun/account/makefun-keypair.json
```

Then verify acceptance + submission id (`makefun status --submission <id>`,
claim code private — never print it), log it in PROGRESS.md, and report to Japrax.
