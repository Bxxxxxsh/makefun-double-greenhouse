// Shared painting helpers for the three greenhouse scenes: shapes, plants,
// pots and small props, all drawn with canvas paths so the game ships no image
// files and every difference is a deliberate stroke, not a swapped bitmap.

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

/** A single leaf: a pointed oval from (x,y) reaching `len` at `angle`. */
export function leaf(ctx, x, y, len, angle, fill, widthRatio = 0.34) {
  const tipX = x + Math.cos(angle) * len;
  const tipY = y + Math.sin(angle) * len;
  const midX = x + Math.cos(angle) * len * 0.5;
  const midY = y + Math.sin(angle) * len * 0.5;
  const px = Math.cos(angle + Math.PI / 2) * len * widthRatio;
  const py = Math.sin(angle + Math.PI / 2) * len * widthRatio;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(midX + px, midY + py, tipX, tipY);
  ctx.quadraticCurveTo(midX - px, midY - py, x, y);
  ctx.fillStyle = fill;
  ctx.fill();
  line(ctx, x, y, tipX, tipY, 'rgba(20,40,20,0.25)', 1.4);
}

/** A fern frond: a curved stem with leaflets shrinking toward the tip. */
export function frond(ctx, x, y, len, angle, fill) {
  const bend = 0.55;
  const steps = 9;
  let px = x, py = y, a = angle;
  const seg = len / steps;
  for (let i = 0; i < steps; i++) {
    const nx = px + Math.cos(a) * seg;
    const ny = py + Math.sin(a) * seg;
    line(ctx, px, py, nx, ny, fill, 2.4);
    const leafLen = len * 0.30 * (1 - i / (steps + 2));
    leaf(ctx, nx, ny, leafLen, a - 0.95, fill, 0.22);
    leaf(ctx, nx, ny, leafLen, a + 0.95, fill, 0.22);
    px = nx; py = ny; a += bend / steps * (angle < -Math.PI / 2 ? -1 : 1) * (Math.cos(angle) >= 0 ? 1 : -1);
  }
}

/** A terracotta pot with a rim; `stripes` paints cream bands on the body. */
export function pot(ctx, x, y, w, h, body = '#c96f4a', stripes = 0) {
  const rimH = Math.max(8, h * 0.18);
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y + rimH);
  ctx.lineTo(x + w / 2, y + rimH);
  ctx.lineTo(x + w * 0.38, y + h);
  ctx.lineTo(x - w * 0.38, y + h);
  ctx.closePath();
  ctx.fillStyle = body;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = 'rgba(0,0,0,0.13)';
  ctx.fillRect(x + w * 0.16, y, w * 0.4, h);
  ctx.fillStyle = '#f6ecd7';
  for (let i = 0; i < stripes; i++) {
    const sy = y + rimH + (h - rimH) * (0.32 + i * 0.3);
    ctx.fillRect(x - w / 2, sy, w, 5);
  }
  ctx.restore();
  rr(ctx, x - w / 2 - 3, y, w + 6, rimH, 4);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(x - w / 2 - 3, y, w + 6, 3);
  ellipse(ctx, x, y + 2, w / 2 - 2, 4, '#5a4030');
}

/** A bushy potted plant: pot plus a spray of leaves in two greens. */
export function pottedPlant(ctx, x, y, scale, greens = ['#3f6d43', '#57875a', '#6fa06b'], stripes = 0, body) {
  const potW = 54 * scale, potH = 46 * scale;
  const topY = y - potH;
  const angles = [-2.5, -2.05, -1.57, -1.1, -0.65];
  angles.forEach((a, i) => {
    leaf(ctx, x, topY + 4, (58 + (i % 3) * 14) * scale, a, greens[i % greens.length]);
  });
  pot(ctx, x, topY, potW, potH, body, stripes);
}

/** A five-petal flower with a golden heart. */
export function flower(ctx, x, y, r, petal, heart = '#e8b13c') {
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    ellipse(ctx, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.58, r * 0.42, petal, a);
  }
  circle(ctx, x, y, r * 0.34, heart);
}

/** A hanging planter: cords from above, a bowl, and trailing vines. */
export function hangingPlant(ctx, x, y, scale, greens, bloomColor) {
  line(ctx, x - 26 * scale, y - 92 * scale, x, y, '#8a6f4d', 2);
  line(ctx, x + 26 * scale, y - 92 * scale, x, y, '#8a6f4d', 2);
  line(ctx, x, y - 92 * scale, x, y, '#8a6f4d', 2);
  for (let i = -2; i <= 2; i++) {
    const vx = x + i * 15 * scale;
    const drop = (44 + Math.abs(i) * -7 + (i % 2) * 12) * scale;
    ctx.beginPath();
    ctx.moveTo(vx, y + 8 * scale);
    ctx.quadraticCurveTo(vx + i * 5 * scale, y + drop * 0.6, vx + i * 8 * scale, y + drop);
    ctx.strokeStyle = greens[0];
    ctx.lineWidth = 2.4;
    ctx.stroke();
    for (let j = 1; j <= 3; j++) {
      leaf(ctx, vx + i * 3 * scale, y + (drop * j) / 3.4, 13 * scale, j % 2 ? 0.5 : 2.4, greens[j % greens.length], 0.4);
    }
  }
  ctx.beginPath();
  ctx.arc(x, y, 30 * scale, 0, Math.PI);
  ctx.closePath();
  ctx.fillStyle = '#a85438';
  ctx.fill();
  ellipse(ctx, x, y, 30 * scale, 6 * scale, '#5a4030');
  for (let i = -2; i <= 2; i++) leaf(ctx, x + i * 8 * scale, y - 2, 30 * scale, -Math.PI / 2 + i * 0.42, greens[Math.abs(i) % greens.length]);
  if (bloomColor) flower(ctx, x + 16 * scale, y - 26 * scale, 9 * scale, bloomColor);
}

/** A butterfly or moth with patterned wings. */
export function butterfly(ctx, x, y, scale, wing, spot) {
  for (const side of [-1, 1]) {
    ellipse(ctx, x + side * 13 * scale, y - 7 * scale, 15 * scale, 10 * scale, wing, side * -0.6);
    ellipse(ctx, x + side * 11 * scale, y + 8 * scale, 12 * scale, 8 * scale, wing, side * 0.7);
    circle(ctx, x + side * 15 * scale, y - 8 * scale, 3.4 * scale, spot);
    circle(ctx, x + side * 11 * scale, y + 8 * scale, 2.6 * scale, spot);
  }
  ellipse(ctx, x, y, 3.4 * scale, 13 * scale, '#33302a');
  circle(ctx, x, y - 14 * scale, 4 * scale, '#33302a');
  ctx.beginPath();
  ctx.moveTo(x - 2 * scale, y - 16 * scale);
  ctx.quadraticCurveTo(x - 12 * scale, y - 28 * scale, x - 16 * scale, y - 24 * scale);
  ctx.moveTo(x + 2 * scale, y - 16 * scale);
  ctx.quadraticCurveTo(x + 12 * scale, y - 28 * scale, x + 16 * scale, y - 24 * scale);
  ctx.strokeStyle = '#33302a';
  ctx.lineWidth = 1.8;
  ctx.stroke();
}

/** A round wall clock showing `hour`:`minute`. */
export function clock(ctx, x, y, r, hour, minute, face = '#fbf4e2', rim = '#7a4b2a') {
  circle(ctx, x, y, r, rim);
  circle(ctx, x, y, r - 5, face);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(ctx, x + Math.cos(a) * (r - 11), y + Math.sin(a) * (r - 11), x + Math.cos(a) * (r - 7), y + Math.sin(a) * (r - 7), '#8a6f4d', 2);
  }
  const ha = ((hour % 12) + minute / 60) * (Math.PI / 6) - Math.PI / 2;
  const ma = minute * (Math.PI / 30) - Math.PI / 2;
  line(ctx, x, y, x + Math.cos(ha) * r * 0.5, y + Math.sin(ha) * r * 0.5, '#22301f', 4);
  line(ctx, x, y, x + Math.cos(ma) * r * 0.74, y + Math.sin(ma) * r * 0.74, '#22301f', 3);
  circle(ctx, x, y, 3.4, '#c96f4a');
}

/** A wooden sign with painted letters. */
export function sign(ctx, x, y, w, text, board = '#7a4b2a', paint = '#f6ecd7') {
  line(ctx, x - w / 3, y - 34, x - w / 3, y - 12, '#5d3a20', 3);
  line(ctx, x + w / 3, y - 34, x + w / 3, y - 12, '#5d3a20', 3);
  rr(ctx, x - w / 2, y - 16, w, 34, 6);
  ctx.fillStyle = board;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = paint;
  ctx.font = '700 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 2);
}

/** A sleeping (or not) cat curled on a rug, tail wrapped around. */
export function cat(ctx, x, y, scale, fur = '#d98e4a', awake = false) {
  ellipse(ctx, x, y + 16 * scale, 62 * scale, 15 * scale, 'rgba(0,0,0,0.12)');
  // tail
  ctx.beginPath();
  ctx.arc(x + 34 * scale, y + 6 * scale, 30 * scale, -0.4, 2.4);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 11 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 34 * scale, y + 6 * scale, 30 * scale, 1.7, 2.05);
  ctx.strokeStyle = '#a8642e';
  ctx.stroke();
  // body
  ellipse(ctx, x, y, 52 * scale, 30 * scale, fur);
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(x + i * 20 * scale, y - 8 * scale, 13 * scale, Math.PI * 1.15, Math.PI * 1.85);
    ctx.strokeStyle = 'rgba(140,80,30,0.55)';
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
  }
  ellipse(ctx, x + 6 * scale, y + 14 * scale, 34 * scale, 13 * scale, '#f3d9b8');
  // head
  const hx = x - 40 * scale, hy = y - 8 * scale;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(hx + side * 14 * scale, hy - 14 * scale);
    ctx.lineTo(hx + side * 20 * scale, hy - 32 * scale);
    ctx.lineTo(hx + side * 2 * scale, hy - 20 * scale);
    ctx.closePath();
    ctx.fillStyle = fur;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + side * 12 * scale, hy - 17 * scale);
    ctx.lineTo(hx + side * 16 * scale, hy - 27 * scale);
    ctx.lineTo(hx + side * 5 * scale, hy - 19 * scale);
    ctx.closePath();
    ctx.fillStyle = '#e8a7a0';
    ctx.fill();
  }
  circle(ctx, hx, hy, 23 * scale, fur);
  ellipse(ctx, hx, hy + 10 * scale, 12 * scale, 8 * scale, '#f3d9b8');
  if (awake) {
    circle(ctx, hx - 9 * scale, hy - 3 * scale, 4.4 * scale, '#22301f');
    circle(ctx, hx + 9 * scale, hy - 3 * scale, 4.4 * scale, '#22301f');
    circle(ctx, hx - 7.6 * scale, hy - 4.6 * scale, 1.5 * scale, '#fff');
    circle(ctx, hx + 10.4 * scale, hy - 4.6 * scale, 1.5 * scale, '#fff');
  } else {
    ctx.beginPath();
    ctx.arc(hx - 9 * scale, hy - 5 * scale, 5 * scale, 0.25, Math.PI - 0.25);
    ctx.arc(hx + 9 * scale, hy - 5 * scale, 5 * scale, 0.25, Math.PI - 0.25);
    ctx.strokeStyle = '#7a4b20';
    ctx.lineWidth = 2.4 * scale;
    ctx.stroke();
  }
  ellipse(ctx, hx, hy + 6 * scale, 3.6 * scale, 2.6 * scale, '#b84a6e');
  for (const side of [-1, 1]) {
    line(ctx, hx + side * 8 * scale, hy + 8 * scale, hx + side * 24 * scale, hy + 5 * scale, 'rgba(90,60,30,0.6)', 1.3);
    line(ctx, hx + side * 8 * scale, hy + 11 * scale, hx + side * 24 * scale, hy + 13 * scale, 'rgba(90,60,30,0.6)', 1.3);
  }
}

/** A watering can with a long spout and a rose head. */
export function wateringCan(ctx, x, y, scale, body = '#5d7f8c') {
  ctx.beginPath();
  ctx.moveTo(x - 8 * scale, y - 26 * scale);
  ctx.lineTo(x - 46 * scale, y - 52 * scale);
  ctx.lineWidth = 9 * scale;
  ctx.strokeStyle = body;
  ctx.lineCap = 'round';
  ctx.stroke();
  ellipse(ctx, x - 50 * scale, y - 54 * scale, 9 * scale, 6 * scale, '#48626e', -0.7);
  rr(ctx, x - 24 * scale, y - 44 * scale, 52 * scale, 46 * scale, 8 * scale);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(x - 24 * scale, y - 44 * scale, 52 * scale, 7 * scale);
  ctx.beginPath();
  ctx.arc(x + 30 * scale, y - 24 * scale, 17 * scale, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = body;
  ctx.lineWidth = 6 * scale;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 2 * scale, y - 44 * scale, 15 * scale, Math.PI, 0);
  ctx.strokeStyle = '#48626e';
  ctx.lineWidth = 5 * scale;
  ctx.stroke();
  flower(ctx, x + 2 * scale, y - 22 * scale, 8 * scale, '#f6ecd7', '#e8b13c');
}

/** Deterministic pseudo-random from a seed, so both panels share their grain. */
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Soft paper grain: faint dots scattered with a fixed seed, identical in
 *  both pictures so the grain itself never looks like a difference. */
export function grain(ctx, w, h, seed, alpha = 0.05) {
  const rand = seeded(seed);
  ctx.fillStyle = `rgba(60,45,25,${alpha})`;
  for (let i = 0; i < 260; i++) {
    ctx.fillRect(rand() * w, rand() * h, 1.6, 1.6);
  }
}
