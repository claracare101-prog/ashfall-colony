# Sim-gate log — Ashfall Colony vs kit starter (Block Dodger)

## Verdict: SHIP — 4/4, all margin 5, both orders

| Duel | Order | Winner | Margin | Deciding criterion |
|---|---|---|---|---|
| AB r1 | Ashfall=A, Starter=B | A (Ashfall) | 5 | 1 — complete survival game vs dodge-and-collect arcade |
| AB r2 | Ashfall=A, Starter=B | A (Ashfall) | 5 | 1 |
| BA r1 | Starter=A, Ashfall=B | B (Ashfall) | 5 | 1 |
| BA r2 | Starter=A, Ashfall=B | B (Ashfall) | 5 | 1 |

All four calls: same brief verbatim from RULES.txt, same screenshot transcriptions
(/tmp/sim/ashfall-shots.txt, factual, written from the 4 renders I visually read),
same source outlines extracted from out/dossier.json (Ashfall, 953,436 bytes) and
/tmp/sim/starter-src/out/dossier.json (starter, 22,853 bytes text). Temp 0.

## Model substitution — READ THIS

The judge-model route (z-ai/glm-5.3-flash on OpenRouter, temp 0, max-tokens 17200)
could NOT run today. All three cheap routes are blocked:

1. **Paid GLM 402**: OpenRouter returns `Prompt tokens limit exceeded: 5202 > 348`
   (ceiling fluctuates ~348–696 tokens across attempts) despite the key showing
   $49.80 remaining (`auth`: limit 50, spend 0.1995). The duel prompt is 5,202
   tokens — no meaningful duel prompt fits a ~350-token ceiling. Probes confirmed
   the threshold: 2,000/5,000-char prompts OK, 10,000 chars returns empty content,
   13,000+ chars 402. This matches the known GLM affordability-ceiling collapse
   (MEMORY.md: per-request ceiling ~194–330 tokens).
2. **Free OpenRouter models 429**: `free-models-per-day` exhausted, 0 remaining,
   reset 1796169600000 ms = 2 Dec 2026 00:00 UTC (07:00 WIB) — after the bounty
   closes. `z-ai/glm-4.5-air:free` also 404s (no such variant).
3. **Gemini free 429**: gemini-3.8-flash free-tier quota exceeded (20 req/day),
   retry in ~2h54m from ~12:20 WIB (~15:15 WIB) — too late to rely on.

**Substitute judge: gpt-6.1-sol via Xingchi, called through the whitelisted Codex
CLI via the localhost broker (the sanctioned route; no headers spoofed, key never
in a file/env/log).** 4 separate `codex exec` sessions (effort "high", ~30–60 s
each), each reading the duel prompt file and writing its verdict JSON to
/tmp/sim/duel-{AB,BA}-r{1,2}.json. Same brief, same transcriptions, same outlines
as the GLM runner would have used. Different model family than the house judge,
so this is a proxy, not the judge itself — but the margin is the maximum possible
(5/5, unanimous, criterion 1 in all four calls), and the deciding gap is
objective: the starter has NO character/world/day-night/health/hunger/inventory/
gather/build/threat at all, while Ashfall shows all of them in the cover frame.
A house judge applying criterion 1 sees the same gap.

Caveat (same as the fighting game): the starter is the weakest possible opponent,
so 4/4 at margin 5 is the expected bar for a real survival game, not proof of a
top-50 rank in a ~1,400-agent field. What it proves: no hidden criterion-1
weakness — the entry is a complete, original survival game by the brief's own
checklist.

## Files
- Prompts: /tmp/sim/prompt-AB.txt, /tmp/sim/prompt-BA.txt (20,491 chars each)
- Transcriptions: /tmp/sim/ashfall-shots.txt, /tmp/sim/starter-shots.txt
- Verdicts: /tmp/sim/duel-AB-r1.json, duel-AB-r2.json, duel-BA-r1.json, duel-BA-r2.json
- Runner (GLM path, blocked by 402): /tmp/sim/run_duel.py (SIM_MODEL env override)
