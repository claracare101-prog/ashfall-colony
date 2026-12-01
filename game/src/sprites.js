import { groundAt } from './config.js';
import { polygon, line, circle, rounded, glow, icon } from './drawing.js';

export function drawTree(ctx, x, y, scale, color, wind = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  polygon(ctx, [[-11, 0], [-6, -64], [-13, -119], [-5 + wind, -174], [1 + wind, -188], [6, -114], [8, -56], [17, 0]], color);
  line(ctx, [[0, -73], [-35, -107], [-44, -145], [-59, -162]], color, 8);
  line(ctx, [[-32, -105], [-63, -113], [-78, -142]], color, 5);
  line(ctx, [[3, -111], [34, -141], [37, -173]], color, 7);
  line(ctx, [[32, -140], [61, -152], [69, -170]], color, 4);
  line(ctx, [[-9, -128], [-35, -154], [-30, -180]], color, 4);
  ctx.restore();
}

export function drawResource(ctx, node, t, night) {
  const { x, y, kind, amount } = node;
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#10202555'; ctx.beginPath(); ctx.ellipse(0, 1, 43, 8, 0, 0, Math.PI * 2); ctx.fill();
  if (kind === 'wood') {
    ctx.rotate(-0.08);
    polygon(ctx, [[-42, -2], [-38, -23], [20, -29], [41, -15], [38, -1]], '#674e40', '#c39361', 2);
    line(ctx, [[-30, -19], [24, -18]], '#a57b50', 3); line(ctx, [[-17, -6], [30, -10]], '#90613e', 2);
    ctx.fillStyle = '#e4b67b'; ctx.beginPath(); ctx.ellipse(33, -13, 11, 14, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#96724b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(33, -13, 6, 9, -0.4, 0, Math.PI * 2); ctx.stroke();
    polygon(ctx, [[-25, -21], [-34, -41], [-30, -43], [-16, -26]], '#997047');
    if (!amount) { ctx.globalAlpha = 0.4; line(ctx, [[-20, -35], [15, -15]], '#17252a', 12); }
  } else if (kind === 'ember') {
    if (amount) glow(ctx, 0, -18, night ? 70 : 45, 'rgba(255,144,54,0.25)');
    polygon(ctx, [[-37, 0], [-27, -15], [20, -17], [39, -1]], '#304345', '#71807a');
    if (amount) {
      ctx.save(); ctx.translate(-18, -17); ctx.rotate(-0.3); icon(ctx, 'ember', 0, 0, 0.9); ctx.restore();
      icon(ctx, 'ember', 1, -29, 1.48); ctx.save(); ctx.translate(23, -17); ctx.rotate(0.4); icon(ctx, 'ember', 0, 0, 0.95); ctx.restore();
      line(ctx, [[-5, -48], [0, -51], [3, -45]], '#ffefaf', 2);
    }
  } else {
    for (let i = 0; i < 7; i++) { const a = i * 1.7; line(ctx, [[0, 0], [Math.sin(a) * 26, -12 - i * 3]], '#61876b', 3); }
    if (amount) { icon(ctx, 'food', 0, -22, 0.9); icon(ctx, 'food', -22, -10, 0.45); icon(ctx, 'food', 21, -10, 0.4); }
  }
  if (node.flash > 0) { ctx.globalAlpha = node.flash * 2; circle(ctx, 0, -20, 27, '#fff4c755'); }
  ctx.restore();
}

export function drawFurnace(ctx, structure, t, ghost = false) {
  const { x, y, fuel } = structure;
  ctx.save(); ctx.translate(x, y);
  if (ghost) ctx.globalAlpha = 0.55;
  if (fuel > 0 && !ghost) {
    glow(ctx, 0, -18, 190, 'rgba(255,153,54,0.25)');
    ctx.strokeStyle = '#ffb36140'; ctx.lineWidth = 1; ctx.setLineDash([4, 8]);
    ctx.beginPath(); ctx.ellipse(0, 4, 155, 28, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 7; i++) {
      const life = (t * 0.22 + i / 7) % 1;
      circle(ctx, Math.sin(i * 11 + life * 2) * (12 + life * 30), -86 - life * 90, 18 + life * 16, `rgba(61,63,57,${0.14 * (1 - life)})`);
    }
  }
  polygon(ctx, [[-48, 3], [-42, -10], [39, -10], [48, 3]], '#182b31', '#82918a');
  rounded(ctx, -34, -66, 68, 65, 8, ghost ? '#8df6d7' : '#526363', '#a9aaa0');
  polygon(ctx, [[-37, -61], [-24, -83], [23, -83], [37, -61]], ghost ? '#c0fce8' : '#7e8b80', '#b8b29c', 2);
  rounded(ctx, -9, -110, 27, 29, 2, '#384b4c', '#8b9690');
  rounded(ctx, -14, -115, 37, 8, 2, '#9ca99a');
  line(ctx, [[-32, -46], [31, -46]], '#31484b', 2); line(ctx, [[-32, -23], [31, -23]], '#31484b', 2);
  line(ctx, [[-16, -64], [-16, -48]], '#8e9c8e', 2); line(ctx, [[20, -43], [20, -25]], '#839286', 2);
  rounded(ctx, -23, -49, 46, 45, 16, '#15262a', '#d5b381');
  if (fuel > 0) {
    glow(ctx, 0, -21, 48, 'rgba(255,132,44,0.5)');
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate((i - 1) * 10, -18); ctx.scale(0.7, 0.8 + Math.sin(t * 10 + i) * 0.16); icon(ctx, 'flame', 0, 0, 0.9, i === 1 ? '#ffce70' : '#f1783b'); ctx.restore(); }
    for (let i = 0; i < 6; i++) { const a = (t * 0.8 + i * 0.17) % 1; circle(ctx, Math.sin(i * 7) * 18, -34 - a * 75, 1.6 * (1 - a), '#ffd482'); }
  }
  for (let i = 0; i < 4; i++) rounded(ctx, -17 + i * 11, -26, 3, 24, 1, '#352c25');
  rounded(ctx, -36, -4, 72, 8, 2, '#79887b');
  ctx.restore();
}

export function drawPalisade(ctx, structure, t, ghost = false) {
  ctx.save(); ctx.translate(structure.x, structure.y);
  if (ghost) ctx.globalAlpha = 0.55;
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 13, h = 68 + (i % 3) * 7;
    polygon(ctx, [[x - 6, 0], [x - 6, -h + 16], [x + 1, -h], [x + 7, -h + 16], [x + 7, 0]], ghost ? '#9bedd2' : '#785b41', '#cf9f68', 1.3);
    line(ctx, [[x + 2, -h + 18], [x + 2, -4]], '#ac8151', 2);
    if (structure.health < 80 && i % 3 === 0) polygon(ctx, [[x - 6, -30], [x + 2, -15], [x + 7, -35], [x + 7, -h], [x - 6, -h]], '#172a2c');
  }
  line(ctx, [[-47, -21], [47, -21]], '#3c4942', 8); line(ctx, [[-47, -49], [47, -49]], '#46514a', 7);
  for (const x of [-32, 20]) { line(ctx, [[x - 4, -56], [x + 5, -41], [x - 4, -16], [x + 6, -27]], '#c6b082', 2); }
  if (structure.flash > 0 && !ghost) { ctx.globalAlpha = structure.flash * 0.35; polygon(ctx, [[-46, 0], [-46, -70], [46, -70], [46, 0]], '#fff4ba'); }
  ctx.restore();
}

export function drawPlayer(ctx, p, t) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.facing, 1);
  if (p.hurt > 0 && Math.floor(t * 18) % 2) ctx.globalAlpha = 0.6;
  const step = Math.sin(p.gait) * 7;
  ctx.fillStyle = '#11282b80'; ctx.beginPath(); ctx.ellipse(0, 3, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  if (p.crouch) ctx.scale(1, 0.8);
  line(ctx, [[-8, -22], [-10 - step, -4]], '#325757', 9); line(ctx, [[8, -22], [11 + step, -4]], '#274449', 9);
  rounded(ctx, -18 - step, -7, 16, 8, 3, '#172d34'); rounded(ctx, 5 + step, -7, 18, 8, 3, '#172d34');
  rounded(ctx, -24, -49, 17, 29, 5, '#42595a', '#acb69b');
  rounded(ctx, -16, -52, 33, 34, 7, '#7fc9b4', '#cfefcf');
  polygon(ctx, [[-12, -38], [15, -39], [15, -23], [-10, -23]], '#499e94');
  rounded(ctx, -15, -24, 32, 6, 2, '#304c4d'); rounded(ctx, -1, -24, 8, 6, 1, '#e7be78');
  polygon(ctx, [[-11, -50], [-37, -44 + Math.sin(t * 6) * 3], [-30, -54], [-49, -54 + Math.sin(t * 4) * 3], [-15, -62]], '#e7864c', '#f8bc72', 1);
  circle(ctx, 0, -63, 19, '#d0ddc8');
  polygon(ctx, [[-17, -68], [-10, -81], [8, -82], [19, -68]], '#e6ebcf', '#e9e6ba', 1);
  rounded(ctx, -7, -70, 27, 14, 5, '#233f48', '#a2cbb6');
  line(ctx, [[-2, -67], [13, -67]], '#8bd8cb', 2); circle(ctx, -15, -63, 4, '#f7b261');
  const swinging = p.gathering > 0 || p.swing > 0;
  const angle = swinging ? Math.sin((p.gathering || p.swing * 3) * Math.PI * 2) * 0.8 - 0.5 : 0.3;
  ctx.save(); ctx.translate(12, -43); ctx.rotate(angle);
  line(ctx, [[0, 0], [17, 8]], '#9bd7bb', 10); circle(ctx, 19, 8, 5, '#e1d6a3');
  line(ctx, [[19, 22], [26, -24]], '#ba9667', 5);
  line(ctx, [[10, -19], [25, -27], [41, -22]], '#e2d5a5', 6);
  polygon(ctx, [[32, -24], [45, -22], [36, -11]], '#a4bdb1');
  if (p.swing > 0) line(ctx, [[36, -39], [55, -16], [52, 12]], '#ffe0a280', 4);
  ctx.restore();
  ctx.restore();
}

export function drawWolf(ctx, wolf, t) {
  ctx.save(); ctx.translate(wolf.x, groundAt(wolf.x)); ctx.scale(wolf.facing * (wolf.alpha ? 1.14 : 1), wolf.alpha ? 1.14 : 1);
  const stride = Math.sin(wolf.gait) * 6;
  glow(ctx, 27, -30, 37, 'rgba(255,100,44,0.15)');
  ctx.fillStyle = '#10232977'; ctx.beginPath(); ctx.ellipse(0, 2, 43, 7, 0, 0, Math.PI * 2); ctx.fill();
  line(ctx, [[-23, -21], [-30 + stride, -3], [-20 + stride, -3]], '#1b2b31', 6);
  line(ctx, [[13, -22], [22 - stride, -3], [32 - stride, -3]], '#213038', 6);
  polygon(ctx, [[-35, -21], [-47, -43], [-59, -37], [-50, -26], [-39, -11]], '#26343a', '#a15c45', 1);
  polygon(ctx, [[-34, -17], [-34, -35], [-18, -46], [6, -43], [19, -51], [35, -40], [38, -26], [22, -17], [9, -12], [-15, -12]], '#26373e', '#b86e49', 1.5);
  polygon(ctx, [[16, -40], [19, -62], [29, -47], [40, -53], [38, -38], [54, -28], [50, -20], [32, -19]], '#34454b', '#c27c51', 1);
  polygon(ctx, [[-28, -35], [-25, -52], [-15, -43], [-10, -54], [-3, -43], [3, -53], [8, -40]], '#dd7945');
  line(ctx, [[-26, -31], [-15, -34], [-2, -27], [8, -29]], '#ea8d4a', 2);
  circle(ctx, 36, -38, 3.6, '#ffdc7b'); circle(ctx, 37, -39, 1.5, '#fff5c2');
  polygon(ctx, [[48, -29], [57, -27], [53, -21], [47, -23]], '#141f27');
  if (wolf.biting > 0) { polygon(ctx, [[38, -19], [54, -10], [52, -23]], '#c97852'); line(ctx, [[44, -22], [46, -17]], '#fff1b8', 2); }
  else line(ctx, [[38, -22], [48, -22]], '#e9ad76', 1);
  if (wolf.stun) circle(ctx, 15, -64, 4, '#ffe5a0');
  ctx.restore();
}
