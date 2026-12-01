import { CYCLE, STEP } from './config.js';
import { createRandom } from './random.js';
import { createPlayer, updatePlayer } from './player.js';
import { createResources, updateGathering } from './resources.js';
import { updateBuilding } from './build.js';
import { spawnPack, updateWolves } from './threat.js';
import { scriptedInput } from './input.js';
export function createWorld(seed = 1, audio = null) {
  const random = createRandom(seed);
  return {
    seed, random, audio, time: 0, day: 1, night: false, phase: 0, lastPackDay: 0, player: createPlayer(),
    inventory: { wood: 0, ember: 0, food: 3 }, resources: createResources(random), structures: [], wolves: [],
    sparks: [], popups: [], built: 0, gathered: 0, kills: 0, score: 0,
    over: false, paused: false, help: false, buildMenu: false, selected: 'furnace', ghostX: 376,
    nearFire: false, repairTimer: 0, shake: 0, deathCause: '',
    toast: { text: 'Hold E to gather fallen wood. Raise a furnace before the first night.', life: 8 },
    scenery: createScenery(seed),
  };
}
export function createScenery(seed) {
  const random = createRandom(Number(seed) + 907);
  return {
    ash: Array.from({ length: 105 }, () => ({ x: random() * 1280, y: random() * 650, size: random() * 2.2 + 0.7, speed: 12 + random() * 30, phase: random() * 6.28 })),
    rocks: Array.from({ length: 130 }, () => ({ x: random() * 1280, y: 580 + random() * 100, w: 4 + random() * 30, h: 2 + random() * 9 })),
    stars: Array.from({ length: 80 }, () => ({ x: random() * 1280, y: 140 + random() * 260, r: 0.5 + random() * 1.5 })),
    grass: Array.from({ length: 140 }, () => ({ x: random() * 1280, h: 3 + random() * 11 })),
  };
}
export function updateDayNight(state) {
  const day = Math.floor(state.time / CYCLE.total) + 1, phase = state.time % CYCLE.total, night = phase >= CYCLE.day;
  if (day !== state.day) {
    state.toast = { text: `DAWN ${day} · you held the colony. Fresh driftwood and ashfruit have arrived.`, life: 6 };
    for (const node of state.resources) node.amount = Math.min(node.max, node.amount + (node.kind === 'food' ? 2 : 1));
  }
  state.day = day; state.phase = phase;
  if (phase >= 55 && state.lastPackDay !== day) { spawnPack(state); state.lastPackDay = day; }
  if (night && !state.night) { state.audio?.play('night'); state.toast = { text: 'EMBER NIGHT · the pack is hunting. Hold your ground.', life: 5 }; }
  state.night = night;
}
export function stepWorld(state, dt = STEP, input = scriptedInput()) {
  if (state.over || state.paused || state.help) return;
  state.time += dt; updateDayNight(state);
  updatePlayer(state, dt, input); updateBuilding(state, dt, input); updateGathering(state, dt, input); updateWolves(state, dt);
  state.score = (state.day - 1) * 250 + state.built * 100 + state.gathered * 5 + state.kills * 40;
  state.shake = Math.max(0, state.shake - dt * 30); state.toast.life = Math.max(0, state.toast.life - dt);
  for (const popup of state.popups) { popup.life -= dt; popup.y -= dt * 22; }
  state.popups = state.popups.filter(p => p.life > 0);
  for (const spark of state.sparks) { spark.life -= dt; spark.x += spark.vx * dt; spark.y += spark.vy * dt; spark.vy += dt * 240; }
  state.sparks = state.sparks.filter(p => p.life > 0); state.audio?.update(dt, state.night);
  if (state.player.health <= 0) { state.over = true; state.audio?.play('over'); }
}
