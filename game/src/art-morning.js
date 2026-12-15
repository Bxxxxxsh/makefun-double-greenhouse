// Scene 1 — Morning Glasshouse. Arched windows, fern shelves, a potting table
// and a cat asleep on the rug. Variant 1 hides the seven listed differences.

import { butterfly, cat, circle, clock, ellipse, flower, frond, grain, hangingPlant, leaf, line, pot, pottedPlant, rr, sign, wateringCan } from './art.js';

const GREENS = ['#3f6d43', '#57875a', '#74a86e'];

function skyAndWindows(ctx, v) {
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#a8d4e6');
  sky.addColorStop(0.65, '#d9ecd9');
  sky.addColorStop(1, '#f2e7c4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 576, 498);

  // distant hedge and rooftops beyond the glass
  ctx.fillStyle = '#8fb573';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  for (let x = 0; x <= 576; x += 48) ctx.quadraticCurveTo(x + 24, 262 - ((x / 48) % 3) * 12, x + 48, 300);
  ctx.lineTo(576, 340); ctx.lineTo(0, 340);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c98a5e';
  ctx.beginPath();
  ctx.moveTo(392, 292); ctx.lineTo(436, 258); ctx.lineTo(480, 292); ctx.closePath(); ctx.fill();
  ctx.fillRect(404, 292, 64, 34);
  ctx.fillStyle = '#f6ecd7';
  ctx.fillRect(424, 302, 16, 18);

  // sun, or the cloud that swallows it (difference: sun-cloud)
  if (v === 0) {
    const glow = ctx.createRadialGradient(96, 78, 6, 96, 78, 86);
    glow.addColorStop(0, 'rgba(255,217,104,0.85)');
    glow.addColorStop(1, 'rgba(255,217,104,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 220, 190);
    circle(ctx, 96, 78, 30, '#ffd968');
    circle(ctx, 96, 78, 24, '#ffe89a');
  } else {
    ellipse(ctx, 78, 84, 44, 22, '#f4f7f5');
    ellipse(ctx, 116, 74, 38, 26, '#fbfdfc');
    ellipse(ctx, 96, 92, 52, 20, '#e9f0ee');
    circle(ctx, 132, 56, 13, '#ffd968');
  }
  ellipse(ctx, 452, 66, 42, 17, 'rgba(255,255,255,0.85)');
  ellipse(ctx, 482, 56, 30, 15, 'rgba(255,255,255,0.85)');

  // arched window frames
  ctx.strokeStyle = '#47624c';
  ctx.lineWidth = 7;
  for (const x of [18, 198, 378]) {
    ctx.beginPath();
    ctx.moveTo(x, 330);
    ctx.lineTo(x, 128);
    ctx.arc(x + 80, 128, 80, Math.PI, 0);
    ctx.lineTo(x + 160, 330);
    ctx.stroke();
    line(ctx, x + 80, 50, x + 80, 330, '#47624c', 4);
    line(ctx, x, 196, x + 160, 196, '#47624c', 4);
    line(ctx, x, 268, x + 160, 268, '#47624c', 4);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.beginPath();
  ctx.moveTo(60, 330); ctx.lineTo(190, 60); ctx.lineTo(238, 60); ctx.lineTo(120, 330);
  ctx.closePath(); ctx.fill();
}

function floorAndRug(ctx) {
  ctx.fillStyle = '#c9b18c';
  ctx.fillRect(0, 330, 576, 168);
  ctx.strokeStyle = 'rgba(120,90,55,0.35)';
  ctx.lineWidth = 2;
  for (let x = -80; x < 640; x += 72) line(ctx, x, 498, x + 46, 330, 'rgba(120,90,55,0.30)', 2);
  line(ctx, 0, 376, 576, 376, 'rgba(120,90,55,0.35)', 2);
  line(ctx, 0, 434, 576, 434, 'rgba(120,90,55,0.35)', 2);
  // woven rug under the cat
  ellipse(ctx, 288, 456, 150, 34, '#b84a6e');
  ellipse(ctx, 288, 456, 132, 28, '#c96f4a');
  ellipse(ctx, 288, 456, 108, 21, '#e0a458');
  ellipse(ctx, 288, 456, 80, 14, '#f0d9a8');
}

function shelves(ctx, v) {
  // left fern shelf
  ctx.fillStyle = '#7a4b2a';
  ctx.fillRect(22, 300, 176, 10);
  ctx.fillRect(34, 310, 8, 26); ctx.fillRect(178, 310, 8, 26);
  frond(ctx, 62, 300, 96, -2.2, GREENS[0]);
  frond(ctx, 62, 300, 110, -1.7, GREENS[1]);
  frond(ctx, 62, 300, 92, -1.15, GREENS[2]);
  pot(ctx, 62, 272, 48, 30, '#a85438', 1);
  pottedPlant(ctx, 132, 300, 0.72, GREENS);
  // a potted bloom on the floor below the shelf; its colour is a difference
  line(ctx, 150, 376, 150, 342, GREENS[0], 3.4);
  leaf(ctx, 150, 362, 24, -2.6, GREENS[1]);
  leaf(ctx, 150, 362, 24, -0.5, GREENS[1]);
  flower(ctx, 150, 330, 17, v === 0 ? '#e87fa8' : '#fbf4e2');
  pot(ctx, 150, 376, 44, 34, '#5d7f8c', 1);

  // right shelf with jars and a small cactus
  ctx.fillStyle = '#7a4b2a';
  ctx.fillRect(384, 300, 170, 10);
  ctx.fillRect(396, 310, 8, 26); ctx.fillRect(530, 310, 8, 26);
  for (const [jx, fill] of [[410, '#e0a458'], [442, '#b84a6e']]) {
    rr(ctx, jx - 13, 262, 26, 38, 6);
    ctx.fillStyle = 'rgba(240,248,245,0.75)';
    ctx.fill();
    ctx.fillStyle = fill;
    ctx.fillRect(jx - 10, 282, 20, 15);
    ctx.fillStyle = '#8a6f4d';
    ctx.fillRect(jx - 11, 256, 22, 8);
  }
  // cactus
  ellipse(ctx, 516, 258, 15, 34, '#4d7c4f');
  ellipse(ctx, 492, 268, 9, 20, '#57875a');
  ellipse(ctx, 540, 264, 9, 24, '#57875a');
  flower(ctx, 516, 222, 10, '#e87fa8');
  pot(ctx, 516, 284, 44, 18, '#c96f4a', 0);
}

function table(ctx, v) {
  // potting table across the middle
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(196, 372, 210, 12);
  ctx.fillStyle = '#6f4525';
  ctx.fillRect(210, 384, 10, 62);
  ctx.fillRect(382, 384, 10, 62);
  ctx.fillRect(210, 424, 182, 7);
  pottedPlant(ctx, 238, 372, 0.62, GREENS, 0, '#5d7f8c');
  // seedling tray
  rr(ctx, 282, 352, 74, 20, 4);
  ctx.fillStyle = '#47624c';
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    const sx = 294 + i * 17;
    leaf(ctx, sx, 352, 17, -2.2, GREENS[2], 0.4);
    leaf(ctx, sx, 352, 17, -0.9, GREENS[1], 0.4);
  }
  // trowel resting on the table
  line(ctx, 374, 366, 398, 356, '#9aa5a1', 5);
  rr(ctx, 392, 348, 22, 10, 5);
  ctx.fillStyle = '#a85438';
  ctx.fill();
  // under the table: sacks and spare pots
  ellipse(ctx, 252, 440, 30, 20, '#b99a68');
  ellipse(ctx, 252, 428, 22, 10, '#cbb287');
  pot(ctx, 330, 428, 40, 26, '#a85438', 0);
  pot(ctx, 366, 434, 32, 20, '#c96f4a', 1);
  // the tall striped pot beside the table (difference: pot-stripe)
  frond(ctx, 430, 330, 104, -2.05, GREENS[0]);
  frond(ctx, 430, 330, 118, -1.55, GREENS[1]);
  frond(ctx, 430, 330, 96, -1.05, GREENS[2]);
  pot(ctx, 430, 330, 62, 58, '#c96f4a', v === 0 ? 2 : 1);
}

export function paintMorning(ctx, v) {
  skyAndWindows(ctx, v);
  floorAndRug(ctx);
  hangingPlant(ctx, 96, 150, 0.85, GREENS, '#e87fa8');
  hangingPlant(ctx, 486, 196, 0.7, GREENS, null);
  // clock and sign hang over the middle window (differences: clock, sign)
  clock(ctx, 288, 74, 32, 9, v === 0 ? 5 : 25);
  sign(ctx, 470, 128, 118, v === 0 ? 'FERNS' : 'FERN');
  shelves(ctx, v);
  table(ctx, v);
  wateringCan(ctx, 96, 452, 1.05);
  // butterfly over the table (difference: butterfly)
  butterfly(ctx, 392, 196, 1.05, v === 0 ? '#e08a3c' : '#5d8fc9', v === 0 ? '#7a3b1e' : '#f6ecd7');
  butterfly(ctx, 210, 150, 0.6, '#b84a6e', '#f6ecd7');
  // cat on the rug (difference: cat-eyes)
  cat(ctx, 288, 448, 1.0, '#d98e4a', v === 1);
  grain(ctx, 576, 498, 1234, 0.04);
}
