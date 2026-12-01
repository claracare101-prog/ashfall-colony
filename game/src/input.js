import { VIEW } from './config.js';
export function createInput(canvas, wakeAudio) {
  const down = new Set();
  const pressed = new Set();
  const mouse = { x: 640, y: 400, clicked: false, active: false };
  const aliases = { ArrowLeft: 'a', ArrowRight: 'd', ArrowUp: 'w', ArrowDown: 's', ' ': 'space' };
  const keyName = event => aliases[event.key] || event.key.toLowerCase();
  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = keyName(event);
    if (!down.has(key)) pressed.add(key);
    down.add(key);
    if (['a', 'd', 'w', 's', 'space', 'enter'].includes(key)) event.preventDefault();
    wakeAudio();
  });
  window.addEventListener('keyup', event => down.delete(keyName(event)));
  window.addEventListener('blur', () => { down.clear(); pressed.clear(); });
  canvas.addEventListener('pointermove', event => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = (event.clientX - rect.left) * VIEW.width / rect.width;
    mouse.y = (event.clientY - rect.top) * VIEW.height / rect.height;
    mouse.active = true;
  });
  canvas.addEventListener('pointerdown', () => { mouse.clicked = true; wakeAudio(); });
  canvas.addEventListener('contextmenu', event => event.preventDefault());
  return { down, pressed, mouse, held: key => down.has(key), hit: key => pressed.has(key), clear() { pressed.clear(); mouse.clicked = false; } };
}
export function scriptedInput(keys = [], hits = []) {
  return { held: key => keys.includes(key), hit: key => hits.includes(key), mouse: { clicked: false, active: false } };
}
