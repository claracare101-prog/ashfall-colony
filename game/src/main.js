import { VIEW, STEP } from './config.js';
import { createWorld, stepWorld } from './world.js';
import { createInput, scriptedInput } from './input.js';
import { createAudio } from './audio.js';
import { renderGame } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const context = canvas.getContext('2d', { alpha: false });
canvas.width = VIEW.width; canvas.height = VIEW.height;
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1) >>> 0;
const audio = createAudio(params.get('mute') === '1');
const input = createInput(canvas, () => audio.wake());
let state = createWorld(seed, audio);
let frozen = ['cover', 'night', 'build', 'danger'].includes(params.get('shot'));
if (frozen) stageShot(params.get('shot'), state);
let accumulator = 0;
let previous;
let lastStatus = '';

function reset() { state = createWorld(seed, audio); frozen = false; }
function frame(timestamp) {
  const elapsed = previous === undefined ? 0 : Math.min(0.1, (timestamp - previous) / 1000);
  previous = timestamp;
  if (input.hit('m')) { audio.toggle(); input.pressed.delete('m'); }
  if (input.hit('p')) { state.paused = !state.paused; frozen = false; input.pressed.delete('p'); }
  if (input.hit('h')) { state.help = !state.help; frozen = false; input.pressed.delete('h'); }
  if (state.over && (input.hit('enter') || input.mouse.clicked)) reset();
  if (frozen && (input.down.size || input.mouse.clicked)) frozen = false;
  let consumed = false;
  if (!frozen && !state.paused && !state.help && !state.over) {
    accumulator += elapsed;
    let first = true;
    while (accumulator >= STEP) {
      stepWorld(state, STEP, first ? input : { held: input.held, hit: () => false, mouse: { ...input.mouse, clicked: false } });
      accumulator -= STEP; first = false; consumed = true;
    }
  } else accumulator = 0;
  renderGame(context, state);
  const status = state.over ? `Game over. ${state.day - 1} days survived. Score ${state.score}. Enter to restart.` : `Day ${state.day}. Health ${Math.ceil(state.player.health)}. Hunger ${Math.ceil(state.player.hunger)}. Warmth ${Math.ceil(state.player.warmth)}.`;
  if (status !== lastStatus) { document.getElementById('status').textContent = status; lastStatus = status; }
  if (consumed || state.paused || state.help || state.over) input.clear();
  requestAnimationFrame(frame);
}

// Transparent diagnostics: smoke tests advance these same rules, with the same seed.
window.__ashfall = {
  get state() { return state; },
  get frozen() { return frozen; },
  reset,
  advance(seconds, keys = [], hits = []) {
    for (let i = 0; i < Math.round(seconds / STEP); i++) stepWorld(state, STEP, scriptedInput(keys, i === 0 ? hits : []));
    renderGame(context, state);
  },
  render: () => renderGame(context, state),
};
document.documentElement.dataset.ready = 'true';
renderGame(context, state);
requestAnimationFrame(frame);
