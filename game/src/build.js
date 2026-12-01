import { clamp, groundAt, RECIPES } from './config.js';
export function canBuild(state, kind, x) {
  const recipe = RECIPES[kind];
  return state.inventory.wood >= recipe.wood && state.inventory.ember >= recipe.ember && x > 65 && x < 1210 && !state.structures.some(s => Math.abs(s.x - x) < (s.kind === 'furnace' || kind === 'furnace' ? 96 : 72));
}
export function buildStructure(state, kind, x) {
  if (!canBuild(state, kind, x)) return false;
  const recipe = RECIPES[kind];
  state.inventory.wood -= recipe.wood; state.inventory.ember -= recipe.ember;
  state.structures.push({ kind, x, y: groundAt(x), health: recipe.health, maxHealth: recipe.health, fuel: kind === 'furnace' ? 100 : 0, flash: 1 });
  state.built++; state.audio?.play('build');
  state.toast = { text: kind === 'furnace' ? 'Furnace lit · return here for warmth. R to stoke.' : 'Palisade raised · hold E beside it to repair.', life: 4 };
  return true;
}
export function updateBuilding(state, dt, input) {
  if (input.hit('b')) state.buildMenu = !state.buildMenu;
  if (input.hit('1')) { state.selected = 'palisade'; state.buildMenu = true; }
  if (input.hit('2')) { state.selected = 'furnace'; state.buildMenu = true; }
  if (input.hit('escape')) state.buildMenu = false;
  state.ghostX = clamp(state.player.x + state.player.facing * 88, 70, 1200);
  if (state.buildMenu && input.mouse.active && input.mouse.y > 325 && input.mouse.y < 620 && Math.abs(input.mouse.x - state.player.x) < 220) state.ghostX = clamp(input.mouse.x, 70, 1200);
  if (state.buildMenu && (input.hit('enter') || input.mouse.clicked)) {
    if (input.mouse.clicked && input.mouse.y > 680 && input.mouse.y < 770) {
      if (input.mouse.x > 430 && input.mouse.x < 765) state.selected = 'palisade';
      if (input.mouse.x >= 765 && input.mouse.x < 1100) state.selected = 'furnace';
    } else if (buildStructure(state, state.selected, state.ghostX)) state.buildMenu = false;
    else state.toast = { text: 'Need resources and clear ground · gather, then try another spot.', life: 2.5 };
  }
  for (const structure of state.structures) {
    structure.flash = Math.max(0, structure.flash - dt * 2);
    if (structure.kind === 'furnace') {
      structure.fuel = Math.max(0, structure.fuel - dt * (state.night ? 0.85 : 0.45));
      if (Math.abs(structure.x - state.player.x) < 125 && input.hit('r')) {
        let fuel = 0;
        if (input.held('s') && state.inventory.wood >= 2) { state.inventory.wood -= 2; fuel = 35; }
        else if (state.inventory.ember >= 1) { state.inventory.ember--; fuel = 75; }
        else if (state.inventory.wood >= 2) { state.inventory.wood -= 2; fuel = 35; }
        if (fuel) { structure.fuel = Math.min(150, structure.fuel + fuel); state.audio?.play('build'); state.toast = { text: 'Furnace stoked · the fire holds a little longer.', life: 3 }; }
        else state.toast = { text: 'Fuel needed · 1 ember or 2 wood', life: 3 };
      }
    } else if (Math.abs(structure.x - state.player.x) < 75 && input.held('e') && !state.buildMenu && structure.health < structure.maxHealth && state.inventory.wood > 0) {
      state.repairTimer += dt;
      if (state.repairTimer > 0.6) { state.repairTimer = 0; state.inventory.wood--; structure.health = Math.min(structure.maxHealth, structure.health + 40); structure.flash = 1; }
    }
  }
  state.structures = state.structures.filter(s => s.health > 0);
}
