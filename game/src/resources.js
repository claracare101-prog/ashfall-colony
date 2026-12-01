import { groundAt } from './config.js';
export function createResources(random) {
  return [
    { kind: 'wood', x: 235, amount: 12 }, { kind: 'wood', x: 114, amount: 7 },
    { kind: 'ember', x: 590, amount: 11 }, { kind: 'ember', x: 745, amount: 7 },
    { kind: 'food', x: 80, amount: 4 }, { kind: 'food', x: 1060, amount: 5 },
    { kind: 'wood', x: 1120, amount: 9 }, { kind: 'ember', x: 1184, amount: 7 },
  ].map((node, index) => ({ ...node, id: index, x: node.x + (index > 1 ? Math.round(random() * 12 - 6) : 0), max: node.amount, progress: 0, flash: 0, y: groundAt(node.x) }));
}
export function nearestResource(state) {
  return state.resources.filter(node => node.amount > 0 && Math.abs(node.x - state.player.x) < 82)
    .sort((a, b) => Math.abs(a.x - state.player.x) - Math.abs(b.x - state.player.x))[0];
}
export function updateGathering(state, dt, input) {
  const p = state.player, node = nearestResource(state);
  p.target = node || null; p.gathering = 0;
  for (const resource of state.resources) resource.flash = Math.max(0, resource.flash - dt);
  if (!node || !input.held('e') || state.buildMenu || !p.grounded) return;
  p.facing = node.x > p.x ? 1 : -1; node.progress += dt / 0.7; p.gathering = node.progress;
  if (node.progress >= 1) {
    node.progress = 0; node.amount--; node.flash = 0.35;
    const amount = node.kind === 'food' ? 1 : 2;
    state.inventory[node.kind] += amount; state.gathered += amount; state.audio?.play('gather');
    state.popups.push({ x: node.x, y: node.y - 76, text: `+${amount} ${node.kind === 'ember' ? 'EMBER' : node.kind === 'food' ? 'ASHFRUIT' : 'WOOD'}`, color: '#adf2d3', life: 1.5 });
    for (let i = 0; i < 8; i++) state.sparks.push({ x: node.x, y: node.y - 24, vx: (state.random() - 0.5) * 130, vy: -state.random() * 130 - 40, life: 0.6, color: node.kind === 'ember' ? '#ffba66' : '#bee9cb' });
  }
}
