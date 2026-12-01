import { groundAt } from './config.js';
import { hurtPlayer } from './player.js';
export function spawnPack(state) {
  const count = Math.min(7, 2 + state.day);
  for (let i = 0; i < count; i++) {
    const right = i % 4 !== 3;
    state.wolves.push({ x: right ? 1305 + i * 55 : -70 - i * 40, packSlot: i % 3, scoutX: right ? 1050 + i * 70 : 25, y: 560, health: i === 0 ? 100 : 70, maxHealth: i === 0 ? 100 : 70, alpha: i === 0, facing: right ? -1 : 1, cooldown: i * 0.25, stun: 0, gait: i * 2, biting: 0 });
  }
  state.toast = { text: 'Wolves at the treeline · nightfall is coming. Fortify the colony.', life: 5 };
}
export function updateWolves(state, dt) {
  const p = state.player;
  for (const wolf of state.wolves) {
    wolf.cooldown -= dt; wolf.stun = Math.max(0, wolf.stun - dt); wolf.biting = Math.max(0, wolf.biting - dt); wolf.gait += dt * 9;
    wolf.facing = p.x > wolf.x ? 1 : -1;
    if (!state.night) {
      if (state.phase >= 55) wolf.x += Math.sign(wolf.scoutX - wolf.x) * Math.min(Math.abs(wolf.scoutX - wolf.x), dt * 32);
      else wolf.x += (wolf.x > 640 ? 1 : -1) * dt * 95;
      wolf.y = groundAt(wolf.x); continue;
    }
    if (wolf.stun || wolf.health <= 0) continue;
    const direction = wolf.facing;
    const wall = state.structures.filter(s => s.kind === 'palisade' && (s.x - wolf.x) * direction > -35 && (s.x - p.x) * direction < 0)
      .sort((a, b) => Math.abs(wolf.x - a.x) - Math.abs(wolf.x - b.x))[0];
    const target = wall || p, distance = Math.abs(target.x - wolf.x);
    if (distance > (wall ? 62 + wolf.packSlot * 55 : 38 + wolf.packSlot * 25)) {
      const fire = state.structures.some(s => s.kind === 'furnace' && s.fuel > 0 && Math.abs(s.x - wolf.x) < 140);
      wolf.x += direction * dt * (fire ? 24 : 48 + state.day * 4);
    } else if (wolf.cooldown <= 0) {
      wolf.cooldown = 1.9 + wolf.packSlot * 0.2; wolf.biting = 0.35;
      if (wall) {
        wall.health -= 10 + state.day; wall.flash = 1; state.audio?.play('hit');
        for (let i = 0; i < 5; i++) state.sparks.push({ x: wall.x + (wolf.x > wall.x ? 44 : -44), y: wall.y - 38, vx: (state.random() - 0.5) * 130, vy: -30 - state.random() * 90, life: 0.6, color: '#edbc7b' });
      }
      else if (Math.abs(p.y - wolf.y) < 50) hurtPlayer(state, wolf.alpha ? 14 : 9, 'The ember-wolf pack broke through.');
    }
    wolf.y = groundAt(wolf.x);
  }
  for (const wolf of state.wolves.filter(w => w.health <= 0)) {
    state.kills++; state.inventory.ember += 2;
    state.popups.push({ x: wolf.x, y: wolf.y - 70, text: '+2 EMBER · PACK THINNED', color: '#ffbe71', life: 1.8 });
  }
  state.wolves = state.wolves.filter(w => w.health > 0 && w.x > -350 && w.x < 1620);
}
