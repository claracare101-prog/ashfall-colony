// Repeatable scenes made by playing the same harvesting and construction rules.
// The final frame freezes; any gameplay key resumes the playable scene.
import { STEP, groundAt } from './config.js';
import { scriptedInput } from './input.js';
import { stepWorld } from './world.js';
import { buildStructure } from './build.js';

function run(state, seconds, keys = [], hits = []) {
  for (let i = 0; i < Math.round(seconds / STEP); i++) stepWorld(state, STEP, scriptedInput(keys, i === 0 ? hits : []));
}
function walkTo(state, x) {
  const limit = 1000;
  for (let i = 0; Math.abs(state.player.x - x) > 2 && i < limit; i++) stepWorld(state, STEP, scriptedInput([state.player.x < x ? 'd' : 'a']));
}
function waitUntil(state, time) { if (time > state.time) run(state, time - state.time); }

export function stageShot(name, state) {
  // Harvest 32 wood and 16 crystals, then spend them on the actual recipes.
  walkTo(state, 204); run(state, 8.5, ['e']);
  walkTo(state, 128); run(state, 2.85, ['e']);
  walkTo(state, 536); run(state, 5.68, ['e']);
  walkTo(state, 312); buildStructure(state, 'furnace', 400);
  walkTo(state, 228); buildStructure(state, 'palisade', 140);
  walkTo(state, 762); buildStructure(state, 'palisade', 850);
  walkTo(state, 536);
  if (name === 'build') {
    // A second furnace blueprint is a real, affordable placement preview.
    waitUntil(state, 58);
    walkTo(state, 645);
    run(state, STEP, [], ['2']);
    state.player.facing = 1; state.ghostX = 733;
    state.toast = { text: 'Extend the warm zone before nightfall.', life: 4 };
  } else if (name === 'night') {
    waitUntil(state, 88.7);
    walkTo(state, 538);
    state.toast = { text: 'The palisade buys time. Feed the furnace. Hold the line.', life: 8 };
  } else if (name === 'danger') {
    // Endure the cold outside the heat circle, defend with the pick, then retreat.
    walkTo(state, 762);
    for (let i = 0; state.time < 117 && !state.over; i++) {
      const nearby = state.wolves.find(w => Math.abs(w.x - state.player.x) < 90);
      if (nearby) state.player.facing = nearby.x > state.player.x ? 1 : -1;
      stepWorld(state, STEP, scriptedInput([], i % 26 === 0 ? ['space'] : []));
    }
    run(state, 0.7, ['a']);
    state.toast = { text: 'Find the fire · cold drains health when warmth reaches zero.', life: 8 };
  } else {
    waitUntil(state, 68.2);
    run(state, 0.95, ['e']);
    state.toast = { text: '+2 ember gathered · the furnace is lit, but night is almost here.', life: 8 };
  }
  state.player.y = groundAt(state.player.x);
  return state;
}
