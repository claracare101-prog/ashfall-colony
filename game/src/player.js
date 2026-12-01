import { clamp, groundAt } from './config.js';
export function createPlayer() {
  return { x: 288, y: groundAt(288), vy: 0, facing: -1, health: 100, hunger: 92, warmth: 90, swing: 0, hurt: 0, gait: 0, gathering: 0, target: null, grounded: true, crouch: false };
}
export function hurtPlayer(state, amount, cause) {
  if (state.over || state.player.hurt > 0) return;
  state.player.health = Math.max(0, state.player.health - amount);
  state.player.hurt = 0.65; state.deathCause = cause; state.audio?.play('hit'); state.shake = 7;
}
export function updatePlayer(state, dt, input) {
  const p = state.player;
  p.hurt = Math.max(0, p.hurt - dt); p.swing = Math.max(0, p.swing - dt); p.crouch = input.held('s');
  const direction = Number(input.held('d')) - Number(input.held('a'));
  if (direction) { p.facing = direction; p.x = clamp(p.x + direction * (p.crouch ? 90 : 188) * dt, 42, 1220); p.gait += dt * 12; }
  if (input.hit('w') && p.grounded) { p.vy = -300; p.grounded = false; }
  p.vy += 800 * dt; p.y += p.vy * dt;
  const floor = groundAt(p.x);
  if (p.y >= floor) { p.y = floor; p.vy = 0; p.grounded = true; }
  if ((input.hit('space') || (input.mouse.clicked && !state.buildMenu)) && p.swing === 0) {
    p.swing = 0.38; state.audio?.play('swing');
    for (const wolf of state.wolves) {
      if (Math.abs(wolf.x - p.x) < 95 && (wolf.x - p.x) * p.facing > -12) {
        wolf.health -= 40; wolf.stun = 0.5; wolf.x += p.facing * 28;
        state.popups.push({ x: wolf.x, y: floor - 65, text: '−40', color: '#fff1ce', life: 0.8 });
      }
    }
  }
  if (input.hit('f') && state.inventory.food > 0 && p.hunger < 98) {
    state.inventory.food--; p.hunger = Math.min(100, p.hunger + 38); p.health = Math.min(100, p.health + 8);
    state.audio?.play('eat'); state.toast = { text: 'Ashfruit eaten · +38 hunger, +8 health', life: 3 };
  }
  p.hunger = Math.max(0, p.hunger - dt * (direction ? 0.36 : 0.23));
  state.nearFire = state.structures.some(s => s.kind === 'furnace' && s.fuel > 0 && Math.abs(s.x - p.x) < 160);
  p.warmth = clamp(p.warmth + dt * (state.nearFire ? 12 : state.night ? -2.2 : 1.1), 0, 100);
  if (p.hunger === 0) { p.health = Math.max(0, p.health - dt * 2); state.deathCause = 'Hunger took your last strength.'; }
  if (p.warmth === 0) { p.health = Math.max(0, p.health - dt * 4); state.deathCause = 'The ember night froze the colony.'; }
  if (p.hunger > 70 && p.warmth > 65) p.health = Math.min(100, p.health + dt * 0.25);
}
