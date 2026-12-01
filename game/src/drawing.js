// Shared canvas primitives and the game's hand-drawn symbols.
export function polygon(ctx, points, fill, stroke = null, width = 1) {
  ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}
export function line(ctx, points, color, width = 2) {
  ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
export function circle(ctx, x, y, r, color) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
}
export function rounded(ctx, x, y, w, h, r, fill, stroke = null) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
}
export function text(ctx, value, x, y, size = 16, color = '#fff1ce', weight = 500, align = 'left') {
  ctx.font = `${weight} ${size}px "Trebuchet MS", "DejaVu Sans", sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = color; ctx.fillText(value, x, y);
}
export function glow(ctx, x, y, radius, color) {
  const gradient = ctx.createRadialGradient(x, y, 2, x, y, radius);
  gradient.addColorStop(0, color); gradient.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
  ctx.fillStyle = gradient; ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}
export function icon(ctx, kind, x, y, scale = 1, color = '#ffbb65') {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  if (kind === 'ember') {
    polygon(ctx, [[0, -18], [11, -5], [7, 13], [-5, 17], [-12, 1]], '#e6794a', '#ffcf7c', 1.6);
    polygon(ctx, [[0, -18], [3, 0], [-5, 17], [-12, 1]], '#ffbd62');
    polygon(ctx, [[3, 0], [11, -5], [7, 13], [-5, 17]], '#d85b40');
    line(ctx, [[0, -13], [3, 0], [8, -3]], '#ffe6a3', 2);
  } else if (kind === 'wood') {
    rounded(ctx, -17, -5, 30, 12, 4, '#9e6b49', '#e1ac70');
    line(ctx, [[-12, 0], [8, 0]], '#d49860', 2);
    ctx.save(); ctx.rotate(-0.38); rounded(ctx, -13, -13, 30, 12, 4, '#bb8655', '#efbf7e'); circle(ctx, 13, -7, 5, '#e0b77e'); circle(ctx, 13, -7, 2, '#8b624a'); ctx.restore();
  } else if (kind === 'food') {
    circle(ctx, -5, 1, 9, '#db8b66'); circle(ctx, 6, 5, 9, '#efb35e'); circle(ctx, 3, -5, 9, '#efc27a');
    line(ctx, [[2, -5], [4, -17], [13, -21]], '#a5d8a4', 3);
    polygon(ctx, [[4, -15], [-8, -20], [-4, -11]], '#9ac490');
  } else if (kind === 'health') {
    polygon(ctx, [[0, 12], [-13, 0], [-13, -7], [-6, -11], [0, -5], [6, -11], [13, -7], [13, 0]], color);
  } else if (kind === 'hunger') {
    line(ctx, [[-7, -13], [-7, 12]], color, 3); line(ctx, [[-12, -13], [-12, -4], [-2, -4], [-2, -13]], color, 2);
    line(ctx, [[9, -13], [9, 12]], color, 3); polygon(ctx, [[8, -13], [13, -5], [13, 1], [8, 1]], color);
  } else if (kind === 'warmth' || kind === 'flame') {
    polygon(ctx, [[0, -18], [4, -5], [10, -10], [14, 3], [10, 13], [0, 17], [-11, 12], [-14, 2], [-7, -10], [-6, 0]], color);
    polygon(ctx, [[0, -4], [6, 6], [2, 13], [-5, 10], [-6, 5]], '#fff1bd');
  } else if (kind === 'shield') {
    polygon(ctx, [[0, -16], [14, -10], [11, 8], [0, 17], [-11, 8], [-14, -10]], null, color, 2);
    line(ctx, [[-6, 0], [-1, 5], [7, -6]], color, 2);
  } else if (kind === 'moon') {
    circle(ctx, 0, 0, 13, color); circle(ctx, 6, -5, 12, '#152730');
  }
  ctx.restore();
}
