import { CYCLE, RECIPES, COLORS, groundAt } from './config.js';
import { rounded, text, line, circle, icon, polygon } from './drawing.js';

export function drawMeter(ctx, x, label, value, symbol, color, detail) {
  icon(ctx, symbol, x + 13, 45, 0.72, color);
  text(ctx, label, x + 38, 35, 12, '#bfcec1', 700);
  text(ctx, `${Math.ceil(value)}`, x + 184, 57, 24, COLORS.cream, 800, 'right');
  rounded(ctx, x + 38, 46, 100, 9, 4, '#33464a');
  rounded(ctx, x + 38, 46, Math.max(2, value), 9, 4, color);
  text(ctx, detail, x + 38, 76, 10, value < 25 ? '#ffb083' : '#8faaa4', 500);
}

export function drawHud(ctx, state) {
  const p = state.player, night = state.night;
  ctx.fillStyle = '#10232a'; ctx.fillRect(0, 0, 1280, 112);
  line(ctx, [[0, 112], [1280, 112]], '#82917d', 1);
  polygon(ctx, [[25, 66], [43, 30], [51, 44], [58, 30], [78, 66]], '#ea9b5b');
  polygon(ctx, [[42, 66], [48, 50], [56, 66]], '#f6d18a');
  line(ctx, [[42, 22], [49, 17], [59, 19]], '#d2b285', 2);
  text(ctx, 'ASHFALL', 90, 52, 32, '#f4e6c5', 800);
  ctx.letterSpacing = '6px'; text(ctx, 'COLONY', 92, 77, 15, '#dcab73', 600); ctx.letterSpacing = '0px';
  text(ctx, 'A HOME AT THE EDGE OF FIRE', 29, 98, 9, '#829d96', 700);
  line(ctx, [[305, 24], [305, 86]], '#3a5051', 1);
  drawMeter(ctx, 328, 'HEALTH', p.health, 'health', '#ed8f7d', p.health < 30 ? 'WOUNDED · FIND SHELTER' : 'VITAL SIGNS STABLE');
  drawMeter(ctx, 548, 'HUNGER', p.hunger, 'hunger', '#e9c575', p.hunger < 25 ? '[F] EAT ASHFRUIT' : '[F] EAT ASHFRUIT');
  drawMeter(ctx, 768, 'WARMTH', p.warmth, 'warmth', p.warmth < 30 ? '#8ed5e7' : '#9ccfb7', state.nearFire ? '↑ WARMING BY THE FIRE' : night ? '↓ EXPOSED TO THE COLD' : 'ASH-SUN WARMTH');
  line(ctx, [[978, 24], [978, 85]], '#3a5051', 1);
  icon(ctx, night ? 'moon' : 'flame', 1010, 47, 0.75, '#e4be7d');
  text(ctx, `DAY ${String(state.day).padStart(2, '0')}`, 1035, 46, 22, '#f4e6c5', 800);
  text(ctx, night ? 'EMBER NIGHT' : 'AMBER ASHFALL', 1035, 67, 11, night ? '#9fc5cc' : '#d6ad75', 700);
  text(ctx, 'SCORE', 1229, 33, 10, '#91aaa1', 700, 'right');
  text(ctx, String(state.score).padStart(4, '0'), 1229, 58, 22, '#f4e6c5', 700, 'right');
  const remaining = Math.ceil(night ? CYCLE.total - state.phase : CYCLE.day - state.phase);
  const clock = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
  text(ctx, `${night ? 'DAWN' : 'NIGHTFALL'} IN ${clock}`, 1035, 94, 10, '#c7c8ad', 700);
  const cycleX = 329, cycleW = 618, phase = state.phase / CYCLE.total;
  rounded(ctx, cycleX, 96, cycleW, 3, 1, '#354c4e');
  rounded(ctx, cycleX, 96, cycleW * 0.6, 3, 1, '#c5965f');
  circle(ctx, cycleX + cycleW * phase, 97.5, 4, '#f7d99c');
  // The satchel and controls use the same dark metal as the title band.
  ctx.fillStyle = '#10232af5'; ctx.fillRect(0, 680, 1280, 120);
  line(ctx, [[0, 680], [1280, 680]], '#627a70', 1);
  text(ctx, 'SATCHEL', 29, 703, 11, '#b5c6b4', 700);
  text(ctx, 'GATHER • CRAFT • ENDURE', 389, 703, 10, '#8ca39a', 600, 'right');
  const slots = [['wood', 'WOOD'], ['ember', 'EMBER'], ['food', 'ASHFRUIT']];
  slots.forEach(([kind, name], index) => {
    const x = 28 + index * 124;
    rounded(ctx, x, 715, 114, 62, 6, '#1b353b', '#486057');
    icon(ctx, kind, x + 25, 744, kind === 'ember' ? 0.75 : 0.8);
    text(ctx, String(state.inventory[kind]).padStart(2, '0'), x + 96, 746, 24, '#f6e5bf', 700, 'right');
    text(ctx, name, x + 13, 765, 9, '#a9bcae', 700);
  });
  line(ctx, [[417, 703], [417, 779]], '#3b5452', 1);
  if (state.buildMenu) drawBlueprints(ctx, state);
  else {
    text(ctx, night ? 'KEEP THE FIRE. HOLD THE LINE.' : 'BUILD A HOME BEFORE THE COLD.', 447, 712, 16, '#e9dbb9', 700);
    keyHint(ctx, 'A D', 'MOVE', 448, 741);
    keyHint(ctx, 'E', 'GATHER / REPAIR', 597, 741);
    keyHint(ctx, 'B', 'BUILD', 843, 741);
    keyHint(ctx, 'SPACE', 'SWING', 1000, 741);
    text(ctx, `[W / ↑] jump    [R] stoke: 1 ember    [S+R] stoke: 2 wood    [P] pause    [M] ${state.audio?.muted ? 'muted' : 'sound'}    [H] help`, 448, 777, 11, '#a0b7ac', 500);
  }
  if (state.toast.life > 0 && !state.buildMenu) {
    const message = state.toast.text;
    const width = Math.min(900, ctx.measureText(message).width + 60);
    rounded(ctx, 640 - width / 2, 635, width, 30, 5, '#102a30eb', '#8c9c7c66');
    text(ctx, message, 640, 655, 12, '#efdeb3', 600, 'center');
  }
  if (p.warmth < 30 && !state.over) {
    rounded(ctx, 414, 143, 458, 68, 8, '#193341f2', '#88c6d8');
    icon(ctx, 'warmth', 446, 175, 0.8, '#a2deec');
    text(ctx, 'CORE TEMPERATURE FALLING', 475, 169, 17, '#cef1f2', 800);
    text(ctx, 'Retreat to a lit furnace. The cold drains health.', 475, 192, 12, '#abcdd2', 500);
    const furnace = state.structures.find(s => s.kind === 'furnace' && s.fuel > 0);
    if (furnace && !state.nearFire) {
      const x = p.x + (furnace.x < p.x ? -87 : 87);
      rounded(ctx, x - 69, p.y - 130, 138, 28, 5, '#1d3941ed', '#a9cbd1');
      text(ctx, `${furnace.x < p.x ? '←' : '→'} HEAT ${Math.ceil(Math.abs(furnace.x - p.x) / 20)}m`, x, p.y - 111, 12, '#e6d9b2', 800, 'center');
    }
  }
}

function keyHint(ctx, key, label, x, y) {
  const width = Math.max(28, key.length * 9 + 14);
  rounded(ctx, x, y - 17, width, 27, 4, '#304b4d', '#6a8175');
  text(ctx, key, x + width / 2, y + 2, 12, '#efdfb9', 700, 'center');
  text(ctx, label, x + width + 9, y + 2, 11, '#b6c7b9', 700);
}

function drawBlueprints(ctx, state) {
  ['palisade', 'furnace'].forEach((kind, i) => {
    const x = 438 + i * 338, selected = state.selected === kind, recipe = RECIPES[kind];
    rounded(ctx, x, 696, 324, 79, 6, selected ? '#294b48' : '#19323a', selected ? '#b3dfb9' : '#4b6460');
    icon(ctx, kind === 'furnace' ? 'warmth' : 'shield', x + 27, 727, 0.8, selected ? '#e9c184' : '#a9bfae');
    text(ctx, `${i + 1}  ${recipe.name.toUpperCase()}`, x + 54, 720, 15, selected ? '#f5e4bb' : '#b4c5b7', 800);
    text(ctx, `${recipe.wood} WOOD${recipe.ember ? `  +  ${recipe.ember} EMBER` : ''}`, x + 54, 741, 11, '#dfb877', 700);
    text(ctx, selected ? 'ENTER / CLICK TO PLACE · B TO CLOSE' : recipe.description, x + 15, 763, 10, '#a2c4b4', 600);
  });
  text(ctx, 'BLUEPRINTS', 1233, 722, 10, '#9ab8a8', 700, 'right');
  text(ctx, '1 / 2', 1233, 747, 21, '#ead5ac', 700, 'right');
  text(ctx, 'SELECT', 1233, 766, 9, '#9ab8a8', 700, 'right');
}

export function drawWorldLabels(ctx, state) {
  rounded(ctx, 28, 144, 263, 150, 7, '#173036db', '#8c9c7c66');
  text(ctx, 'THE COLONY MUST HOLD', 46, 169, 12, '#f3dcab', 800);
  const objectives = [
    ['Gather wood & ember', state.gathered > 0],
    ['Light a furnace', state.structures.some(s => s.kind === 'furnace')],
    ['Raise a palisade', state.structures.some(s => s.kind === 'palisade')],
    ['Survive the ember night', state.day > 1],
  ];
  objectives.forEach(([label, done], i) => {
    const y = 193 + i * 26;
    circle(ctx, 49, y - 4, 7, done ? '#abd0a6' : '#4e6862');
    if (done) line(ctx, [[46, y - 4], [49, y - 1], [53, y - 7]], '#1d3e3d', 1.5);
    text(ctx, label, 66, y, 12, done ? '#c8dec3' : '#d8c9a5', 500);
  });
  rounded(ctx, 1017, 142, 235, 30, 5, '#233b40b9', '#9caa8a55');
  circle(ctx, 1033, 157, 3, state.night ? '#f4aa6d' : '#e0c586');
  text(ctx, state.night ? 'NIGHT  /  DEFEND & STAY WARM' : 'DAY  /  GATHER & FORTIFY', 1046, 161, 10, '#e1d1b3', 700);
  for (const structure of state.structures) {
    if (structure.kind === 'furnace') {
      const x = structure.x, y = structure.y - 142;
      text(ctx, 'FURNACE', x, y - 4, 12, '#f4d09a', 800, 'center');
      rounded(ctx, x - 43, y + 5, 86, 4, 2, '#233c3c');
      rounded(ctx, x - 43, y + 5, 86 * Math.min(1, structure.fuel / 100), 4, 2, '#e8ae66');
      text(ctx, structure.fuel > 0 ? `FUEL ${Math.ceil(structure.fuel)}%` : 'FIRE OUT · R TO STOKE', x, y + 24, 9, '#ebc78e', 600, 'center');
      if (state.nearFire) text(ctx, '↑ WARMTH', x, structure.y + 40, 12, '#e0bd83', 700, 'center');
    } else {
      const y = structure.y - 107;
      text(ctx, 'PALISADE', structure.x, y, 11, '#e0d2ad', 800, 'center');
      rounded(ctx, structure.x - 37, y + 9, 74, 4, 2, '#253c3d');
      rounded(ctx, structure.x - 37, y + 9, Math.max(1, 74 * structure.health / structure.maxHealth), 4, 2, structure.health < 70 ? '#ef8e68' : '#b2c291');
      if (structure.health < structure.maxHealth) text(ctx, `${Math.ceil(structure.health)} / ${structure.maxHealth}`, structure.x, y + 28, 9, '#eac8a3', 600, 'center');
    }
  }
  const target = state.player.target;
  if (target && !state.buildMenu && target.amount > 0) {
    const x = target.x, y = target.y + 30;
    rounded(ctx, x - 82, y - 15, 164, 29, 5, '#12343af0', '#a7c8ae');
    text(ctx, `E  ${state.player.gathering ? 'GATHERING' : 'HOLD TO GATHER'}`, x, y + 4, 11, '#d7eccc', 800, 'center');
    if (state.player.gathering) { rounded(ctx, x - 80, y + 13, 160 * state.player.gathering, 3, 1, '#b5e9bb'); }
    text(ctx, `${target.kind === 'ember' ? 'EMBER CRYSTAL' : target.kind === 'wood' ? 'FALLEN ASHWOOD' : 'ASHFRUIT'} · ${target.amount} LEFT`, x, y + 33, 9, '#cdd4b5', 600, 'center');
  }
  const visible = state.wolves.filter(w => w.x > 920 && w.x < 1280);
  if (visible.length) {
    const x = 1098, y = 437;
    rounded(ctx, x - 104, y - 19, 208, 28, 4, '#3c3030d9', '#b77953');
    polygon(ctx, [[x - 89, y + 2], [x - 83, y - 10], [x - 77, y + 2]], '#f6ae70');
    text(ctx, 'EMBER-WOLF PACK', x + 9, y, 11, '#ffd49e', 800, 'center');
    text(ctx, state.night ? 'THEY CAN SMELL THE FIRE' : 'HUNTING AT NIGHTFALL', x, y + 25, 9, state.night ? '#f7c18f' : '#3b4b42', 700, 'center');
  }
}

export function drawOverlays(ctx, state) {
  if (!state.over && !state.paused && !state.help) return;
  ctx.fillStyle = '#0c202ad9'; ctx.fillRect(0, 112, 1280, 568);
  rounded(ctx, 345, 224, 590, state.help ? 380 : 328, 12, '#16323af5', '#91aa90');
  if (state.over) {
    icon(ctx, 'flame', 640, 265, 1.1, '#efb16c');
    text(ctx, 'THE LAST EMBER', 640, 319, 32, '#f0dbb0', 800, 'center');
    text(ctx, state.deathCause || 'The colony fell silent.', 640, 353, 15, '#c8cbb1', 500, 'center');
    text(ctx, `${state.day - 1} DAYS SURVIVED`, 640, 403, 21, '#d2e2c3', 800, 'center');
    text(ctx, `SCORE ${state.score}    /    ${state.built} STRUCTURES BUILT`, 640, 437, 16, '#edbd7c', 700, 'center');
    text(ctx, 'ENTER · REKINDLE THE COLONY', 640, 498, 16, '#b9ddc4', 700, 'center');
  } else if (state.help) {
    text(ctx, 'SURVIVE THE ASHFALL', 640, 271, 27, '#f0dbb0', 800, 'center');
    const rows = ['A / D or ← / →  move       W / ↑  jump       S / ↓  crouch', 'Hold E at wood, crystals or ashfruit to gather.', 'B opens blueprints. 1 / 2 select. ENTER or click places.', 'SPACE / click swings the pick. Hold E beside a wall to repair.', 'F eats ashfruit. R fuels fire with ember. S + R uses wood.', 'Fire warms you and slows wolves. Nights grow harder.', 'P pauses. M mutes. H closes this guide.'];
    rows.forEach((row, i) => text(ctx, row, 640, 315 + i * 36, 13, i % 2 ? '#c6d7bd' : '#e7d1a7', 500, 'center'));
  } else {
    text(ctx, 'THE ASH CAN WAIT', 640, 322, 30, '#f0dbb0', 800, 'center');
    text(ctx, `DAY ${state.day} · SCORE ${state.score}`, 640, 375, 18, '#c3d5b9', 600, 'center');
    text(ctx, 'P · RETURN TO THE COLONY', 640, 461, 16, '#b9ddc4', 700, 'center');
  }
}
