# Ashfall Colony

Keep a home alive on the edge of a volcanic island. Gather ashwood, ember crystals and ashfruit in the amber day; build a furnace and palisades before the ember-wolf pack leaves the treeline. Night brings cold as well as teeth.

## Play

Run `node serve.ts`, then open `http://localhost:8080`. The game needs no build, installed packages, external assets or internet connection. All art is Canvas 2D and all sound is synthesized with WebAudio.

| Input | Action |
| --- | --- |
| A/D or left/right | Move |
| W or up | Jump |
| S or down | Crouch |
| Hold E | Gather; repair a nearby damaged palisade |
| B | Open/close blueprints |
| 1 / 2 | Select palisade / furnace |
| Enter or mouse click | Place selected blueprint |
| Space or mouse click | Swing the pick |
| F | Eat an ashfruit |
| R | Stoke a furnace: 1 ember, or 2 wood if no ember |
| S + R | Stoke using 2 wood |
| P / M / H | Pause / mute / help |

Spend wood on protection or on fuel. Fire restores warmth and slows wolves, but consumes fuel; repairs consume wood. Ashfruit restores hunger and a little health. Resource nodes deplete and recover slowly at dawn. Surviving each night, gathering, building and defeating wolves increase the score. Each night brings a stronger pack.

## Deterministic scenes and verification

World layout and gameplay use seeded random streams and fixed simulation steps. `?seed=1` selects the world. `?shot=cover|night|build|danger&seed=1` plays deterministic preparation sequences and freezes their final frame. Press a gameplay key to continue. `?mute=1` starts with sound muted.

`tests/smoke.py` checks browser boot, actual keyboard movement/gathering/pause, recipe costs, furnace warmth, hunger, night spawns, game over, restart, audio toggle, deterministic replay and local-only requests. `scripts/capture.py` writes the four real 1280×800 canvas renders. Both use the installed browser-test Python environment; the capture script tries cached Chromium first and falls back to cached Firefox. In this restricted sandbox, Chromium cannot launch and Patchright's Firefox driver fails evaluation, so the scripts use the installed Playwright Firefox driver from the Patchright Python environment. Browser requests are fulfilled directly from `game/` because the sandbox cannot bind a local listening port. The images are unedited JPEG exports of the browser-rendered game canvas.

Build the dossier twice with:

```sh
mkdir -p out out2
MAKEFUN_OUTPUT_DIR=out node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
diff -r out out2
```

The dossier library in `vendor/makefun-game.ts` is the kit's unchanged file. License: MIT.
