import { groundAt, CYCLE } from './config.js';
import { polygon, line, circle, glow, text, rounded } from './drawing.js';
import { drawTree, drawResource, drawFurnace, drawPalisade, drawPlayer, drawWolf } from './sprites.js';
import { drawHud, drawOverlays, drawWorldLabels } from './hud.js';
import { canBuild } from './build.js';

export function drawSky(ctx, state) {
  const t = state.time, night = state.night;
  const sky = ctx.createLinearGradient(0, 95, 0, 570);
  sky.addColorStop(0, night ? '#162b40' : '#b97758');
  sky.addColorStop(0.5, night ? '#435565' : '#e6b879');
  sky.addColorStop(1, night ? '#a77f69' : '#f3d495');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 640);
  if (night) {
    for (const star of state.scenery.stars) circle(ctx, star.x, star.y, star.r, '#f3deaf99');
    glow(ctx, 988, 203, 95, 'rgba(206,212,174,0.15)');
    circle(ctx, 988, 203, 38, '#e3dfbd'); circle(ctx, 1002, 192, 35, '#2d4354');
  } else {
    glow(ctx, 987, 222, 172, 'rgba(255,224,147,0.42)');
    circle(ctx, 987, 222, 58, '#f7dda0');
    ctx.strokeStyle = '#f7dda044'; ctx.lineWidth = 1;
    for (const r of [68, 79]) { ctx.beginPath(); ctx.arc(987, 222, r, 0, Math.PI * 2); ctx.stroke(); }
  }
  // Ash banks stretch across the sun; their silhouettes stay calm under falling sparks.
  for (let i = 0; i < 5; i++) {
    const x = (i * 319 + t * 2) % 1700 - 200, y = 188 + (i % 3) * 51;
    ctx.fillStyle = night ? '#64707918' : '#ffe3ad20';
    ctx.beginPath(); ctx.ellipse(x, y, 180, 10 + i * 2, 0, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawVolcano(ctx, state) {
  const night = state.night;
  polygon(ctx, [[190, 493], [340, 395], [421, 411], [535, 309], [626, 344], [727, 222], [763, 220], [863, 355], [960, 396], [1150, 497]], night ? '#59616a' : '#a28b76');
  polygon(ctx, [[395, 491], [546, 357], [605, 370], [728, 223], [745, 225], [703, 348], [734, 400], [683, 492]], night ? '#3f505c' : '#7d7971');
  polygon(ctx, [[737, 225], [763, 220], [862, 355], [961, 396], [1090, 491], [783, 491], [808, 365]], night ? '#4b5360' : '#8d8072');
  polygon(ctx, [[727, 222], [740, 231], [764, 221], [758, 239], [743, 242], [729, 236]], '#f2b078');
  const lava = [[744, 236], [749, 260], [765, 273], [757, 295], [779, 319], [784, 344], [816, 365], [814, 381], [842, 406], [847, 447], [876, 482]];
  if (night) { ctx.save(); ctx.shadowColor = '#ff7a39'; ctx.shadowBlur = 17; line(ctx, lava, '#f18c4b', 5); ctx.restore(); }
  line(ctx, lava, night ? '#ffc47b' : '#cf9a6b', night ? 2 : 3);
  line(ctx, [[750, 281], [732, 310], [736, 329], [709, 358]], night ? '#db8053' : '#b68c6d', 2);
  // A shaped ash plume, drawn without bitmap assets.
  for (let i = 0; i < 13; i++) {
    const x = 744 - i * 21 + Math.sin(i * 1.9) * 10, y = 211 - i * 7;
    ctx.fillStyle = night ? '#384450' : '#8a7769';
    ctx.beginPath(); ctx.ellipse(x, y, 25 + i * 6, 10 + i * 1.5, -0.05, 0, Math.PI * 2); ctx.fill();
  }
  polygon(ctx, [[0, 485], [82, 444], [160, 466], [218, 431], [299, 465], [387, 419], [466, 462], [537, 440], [639, 494]], night ? '#394d58' : '#8b8b79');
  polygon(ctx, [[856, 491], [963, 442], [1010, 453], [1087, 404], [1175, 445], [1242, 411], [1280, 437], [1280, 541]], night ? '#344b57' : '#7e8574');
  const mist = ctx.createLinearGradient(0, 429, 0, 540); mist.addColorStop(0, '#e3c99800'); mist.addColorStop(1, night ? '#91a59833' : '#e9d9a65c');
  ctx.fillStyle = mist; ctx.fillRect(0, 429, 1280, 120);
  for (let i = 0; i < 8; i++) line(ctx, [[0, 489 + i * 6], [1280, 489 + i * 6]], night ? '#b9bca411' : '#e5d4a51d', 2);
}

export function drawIsland(ctx, state) {
  const t = state.time;
  // Silhouettes form the treeline behind the small livable shelf.
  for (const tree of [[27, 531, 1.38], [107, 535, 1.1], [178, 542, 0.75], [1019, 539, 0.95], [1113, 539, 1.3], [1232, 543, 1.53]]) drawTree(ctx, tree[0], tree[1], tree[2], state.night ? '#29434a' : '#656d5d', Math.sin(t * 0.3) * 2);
  for (const tree of [[-25, 561, 1.3], [52, 558, 0.87], [1262, 564, 1.15]]) drawTree(ctx, tree[0], tree[1], tree[2], '#2b4241');
  const ridge = [];
  for (let x = 0; x <= 1280; x += 8) ridge.push([x, groundAt(x)]);
  polygon(ctx, [...ridge, [1280, 690], [0, 690]], '#26393b');
  polygon(ctx, ridge.map(([x, y]) => [x, y + 13]).concat([[1280, 676], [0, 676]]), '#203238');
  line(ctx, ridge, '#bead7e', 6); line(ctx, ridge.map(([x, y]) => [x, y + 7]), '#6b7d5b', 4);
  for (const rock of state.scenery.rocks) {
    polygon(ctx, [[rock.x, rock.y], [rock.x + rock.w, rock.y - 3], [rock.x + rock.w - 3, rock.y + rock.h], [rock.x - 2, rock.y + rock.h + 2]], rock.y > 634 ? '#192d32' : '#35474a', '#42525044');
  }
  for (const tuft of state.scenery.grass) {
    const y = groundAt(tuft.x);
    line(ctx, [[tuft.x - 4, y], [tuft.x - 6, y - tuft.h], [tuft.x, y - 2], [tuft.x + 3, y - tuft.h * 0.8]], '#b4a978', 1.2);
  }
  // Exposed seams in the island's basalt: always visible, brighter after sundown.
  const seams = [ [[0, 637], [61, 628], [80, 615], [145, 616], [176, 599]], [[612, 686], [632, 657], [621, 638], [655, 623], [671, 586]], [[1083, 686], [1107, 651], [1136, 636], [1122, 612], [1160, 591], [1194, 584], [1227, 571], [1280, 574]] ];
  for (const seam of seams) {
    ctx.save(); if (state.night) { ctx.shadowColor = '#ff7f35'; ctx.shadowBlur = 15; }
    line(ctx, seam, state.night ? '#e47b43' : '#a56b48', state.night ? 4 : 2);
    line(ctx, seam, state.night ? '#ffc279' : '#d6985f', 1); ctx.restore();
  }
  line(ctx, [[1140, 662], [1190, 670], [1220, 661], [1280, 666]], '#f1954e', 5);
  glow(ctx, 1230, 665, 115, state.night ? 'rgba(255,130,48,0.24)' : 'rgba(255,130,48,0.08)');
}

export function drawWeather(ctx, state, front = false) {
  const t = state.time;
  for (let i = front ? 1 : 0; i < state.scenery.ash.length; i += 2) {
    const p = state.scenery.ash[i];
    const x = (p.x + t * p.speed * 0.35 + Math.sin(t * 0.3 + p.phase) * 12) % 1320 - 20;
    const y = 125 + (p.y + t * p.speed) % 530;
    ctx.globalAlpha = front ? 0.7 : 0.3;
    if (state.night && i % 5 === 0) { glow(ctx, x, y, 9, 'rgba(255,159,66,0.25)'); circle(ctx, x, y, p.size, '#ffc57b'); }
    else { line(ctx, [[x, y], [x + p.size * 1.4, y + p.size * 0.9]], state.night ? '#e2c6a0' : '#fff0bb', p.size * 0.7); }
  }
  ctx.globalAlpha = 1;
}

export function renderGame(ctx, state) {
  ctx.clearRect(0, 0, 1280, 800);
  ctx.save();
  if (state.shake > 0) ctx.translate(Math.sin(state.time * 97) * state.shake * 0.35, Math.cos(state.time * 83) * state.shake * 0.2);
  drawSky(ctx, state); drawVolcano(ctx, state); drawIsland(ctx, state); drawWeather(ctx, state);
  for (const node of state.resources) drawResource(ctx, node, state.time, state.night);
  for (const structure of state.structures) {
    if (structure.kind === 'furnace') drawFurnace(ctx, structure, state.time);
    else drawPalisade(ctx, structure, state.time);
  }
  if (state.buildMenu) {
    const x = state.ghostX, valid = canBuild(state, state.selected, x), ghost = { x, y: groundAt(x), health: 180, fuel: 100 };
    ctx.save(); ctx.globalAlpha = valid ? 0.75 : 0.3;
    if (state.selected === 'furnace') drawFurnace(ctx, ghost, state.time, true); else drawPalisade(ctx, ghost, state.time, true);
    ctx.restore();
    line(ctx, [[x - 48, groundAt(x) + 13], [x + 48, groundAt(x) + 13]], valid ? '#a5efce' : '#f17c6a', 3);
    rounded(ctx, x - 92, groundAt(x) - 153, 184, 30, 5, '#183238e8', valid ? '#a5efce' : '#f17c6a');
    text(ctx, valid ? `ENTER · PLACE ${state.selected.toUpperCase()}` : 'NEED CLEAR GROUND', x, groundAt(x) - 133, 11, valid ? '#bcf4d8' : '#ffaf91', 700, 'center');
  }
  for (const wolf of state.wolves) drawWolf(ctx, wolf, state.time);
  drawPlayer(ctx, state.player, state.time);
  for (const spark of state.sparks) circle(ctx, spark.x, spark.y, 2, spark.color);
  drawWeather(ctx, state, true);
  ctx.restore();
  drawWorldLabels(ctx, state);
  for (const popup of state.popups) { ctx.globalAlpha = Math.min(1, popup.life * 2); text(ctx, popup.text, popup.x, popup.y, 15, popup.color, 800, 'center'); }
  ctx.globalAlpha = 1;
  drawHud(ctx, state); drawOverlays(ctx, state);
}
