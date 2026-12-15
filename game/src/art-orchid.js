// Scene 2 — The Orchid Bench at Dusk. A potting shed: plank walls, a pegboard
// of tools, orchids on the bench and tea going cold. Variant 1 hides eight
// differences.

import { circle, ellipse, flower, grain, leaf, line, pot, rr } from './art.js';

const GREENS = ['#33523a', '#476b4a', '#5d8560'];

function shedWalls(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, 498);
  wall.addColorStop(0, '#6b4a33');
  wall.addColorStop(1, '#54382a');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 576, 498);
  for (let x = 0; x < 576; x += 64) {
    ctx.fillStyle = x % 128 === 0 ? 'rgba(255,220,170,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, 0, 64, 498);
    line(ctx, x, 0, x, 498, 'rgba(30,18,10,0.45)', 2);
  }
  // dusk window, left
  rr(ctx, 36, 36, 150, 168, 10);
  const dusk = ctx.createLinearGradient(0, 36, 0, 204);
  dusk.addColorStop(0, '#7a5a8c');
  dusk.addColorStop(0.6, '#d97b5a');
  dusk.addColorStop(1, '#f0b26a');
  ctx.fillStyle = dusk;
  ctx.fill();
  circle(ctx, 140, 168, 24, '#ffd968');
  ctx.fillStyle = '#4a3560';
  ctx.beginPath();
  ctx.moveTo(36, 204); ctx.lineTo(86, 150); ctx.lineTo(126, 186); ctx.lineTo(160, 158); ctx.lineTo(186, 204);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3d2a1c';
  ctx.lineWidth = 7;
  rr(ctx, 36, 36, 150, 168, 10);
  ctx.stroke();
  line(ctx, 111, 36, 111, 204, '#3d2a1c', 5);
  line(ctx, 36, 120, 186, 120, '#3d2a1c', 5);
  // floor boards
  ctx.fillStyle = '#4a3122';
  ctx.fillRect(0, 428, 576, 70);
  for (let x = -40; x < 620; x += 84) line(ctx, x, 498, x + 30, 428, 'rgba(0,0,0,0.35)', 2);
  line(ctx, 0, 428, 576, 428, 'rgba(0,0,0,0.5)', 3);
}

function pegboard(ctx, v) {
  rr(ctx, 222, 40, 196, 150, 8);
  ctx.fillStyle = '#8a6844';
  ctx.fill();
  ctx.fillStyle = 'rgba(40,24,12,0.5)';
  for (let x = 238; x < 410; x += 22) for (let y = 56; y < 182; y += 22) circle(ctx, x, y, 2.2, 'rgba(40,24,12,0.5)');
  // scissors
  line(ctx, 252, 78, 272, 118, '#c8cfd2', 4);
  line(ctx, 272, 78, 252, 118, '#c8cfd2', 4);
  circle(ctx, 250, 126, 8, null);
  ctx.strokeStyle = '#b84a6e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(250, 126, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(274, 126, 8, 0, Math.PI * 2); ctx.stroke();
  // hand fork
  line(ctx, 322, 96, 322, 140, '#a85438', 7);
  for (const dx of [-9, 0, 9]) line(ctx, 322 + dx, 96, 322 + dx, 66, '#c8cfd2', 4);
  line(ctx, 313, 96, 331, 96, '#c8cfd2', 4);
  // twine ball
  circle(ctx, 376, 150, 19, '#cbb287');
  ctx.strokeStyle = 'rgba(120,90,55,0.7)';
  ctx.lineWidth = 2;
  for (const a of [0.4, 1.2, 2.1, 2.9]) {
    ctx.beginPath();
    ctx.ellipse(376, 150, 18, 8, a, 0, Math.PI * 2);
    ctx.stroke();
  }
  line(ctx, 390, 162, 406, 186, '#cbb287', 2);
  // seed packet pinned to the board (difference: packet)
  ctx.save();
  ctx.translate(104, 150);
  ctx.rotate(-0.06);
  rr(ctx, -30, -40, 60, 80, 4);
  ctx.fillStyle = '#f6ecd7';
  ctx.fill();
  ctx.fillStyle = '#57875a';
  ctx.fillRect(-30, -40, 60, 22);
  ctx.fillStyle = '#f6ecd7';
  ctx.font = '700 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('SEEDS', 0, -25);
  if (v === 0) {
    circle(ctx, 0, 8, 13, '#e8b13c');
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, Math.cos(a) * 16, 8 + Math.sin(a) * 16, Math.cos(a) * 21, 8 + Math.sin(a) * 21, '#e8b13c', 3);
    }
  } else {
    circle(ctx, 0, 8, 14, '#5d6fa8');
    circle(ctx, 7, 3, 12, '#f6ecd7');
  }
  ctx.fillStyle = '#7d8b74';
  ctx.font = '10px Georgia, serif';
  ctx.fillText('night mix', 0, 34);
  ctx.restore();
  circle(ctx, 104, 112, 4, '#b84a6e');
}

function lampAndHerbs(ctx, v) {
  // hanging herb bundles (difference: herbs — the right bundle vanishes)
  const bundle = (x, len, tone) => {
    line(ctx, x, 0, x, 66, '#cbb287', 2.5);
    for (let i = -2; i <= 2; i++) {
      leaf(ctx, x, 66, len, Math.PI / 2 + i * 0.34, tone, 0.26);
    }
    ctx.fillStyle = '#a85438';
    ctx.fillRect(x - 9, 60, 18, 9);
  };
  bundle(330, 62, GREENS[1]);
  if (v === 0) bundle(386, 56, GREENS[2]);
  bundle(442, 66, GREENS[0]);
  // bench lamp (difference: lamp)
  line(ctx, 500, 0, 500, 44, '#2c2118', 3);
  ctx.beginPath();
  ctx.moveTo(466, 92);
  ctx.lineTo(484, 46);
  ctx.lineTo(516, 46);
  ctx.lineTo(534, 92);
  ctx.closePath();
  ctx.fillStyle = v === 0 ? '#2f5740' : '#55554e';
  ctx.fill();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(466, 92);
  ctx.lineTo(534, 92);
  ctx.stroke();
  if (v === 0) {
    const glow = ctx.createRadialGradient(500, 104, 4, 500, 104, 120);
    glow.addColorStop(0, 'rgba(255,205,110,0.75)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(380, 20, 196, 240);
    circle(ctx, 500, 96, 11, '#ffe2a0');
  } else {
    circle(ctx, 500, 96, 11, '#8d9291');
  }
}

function orchid(ctx, x, y, scale, blooms, petal) {
  // arching stem with blooms
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 6 * scale, y - 74 * scale, x + 44 * scale, y - 96 * scale);
  ctx.strokeStyle = GREENS[0];
  ctx.lineWidth = 3.4 * scale;
  ctx.stroke();
  for (let i = 0; i < blooms; i++) {
    const t = i / Math.max(1, blooms - 1);
    const bx = x + 8 * scale + t * 40 * scale;
    const by = y - 58 * scale - Math.sin(t * Math.PI * 0.72) * 42 * scale;
    flower(ctx, bx, by, 13 * scale, petal, '#8c2f52');
  }
  leaf(ctx, x, y, 44 * scale, -2.5, GREENS[1], 0.42);
  leaf(ctx, x, y, 50 * scale, -0.65, GREENS[2], 0.42);
  leaf(ctx, x, y, 38 * scale, -1.6, GREENS[0], 0.42);
  pot(ctx, x, y, 46 * scale, 36 * scale, '#e8e0cc', 0);
}

function bench(ctx, v) {
  // bench top and legs
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(28, 316, 520, 14);
  ctx.fillStyle = 'rgba(255,220,170,0.14)';
  ctx.fillRect(28, 316, 520, 4);
  ctx.fillStyle = '#5d3d22';
  ctx.fillRect(48, 330, 12, 100);
  ctx.fillRect(516, 330, 12, 100);
  ctx.fillRect(48, 398, 480, 9);

  // jars on the back edge (difference: jar-cork)
  const jar = (x, fill, cork) => {
    rr(ctx, x - 16, 258, 32, 58, 7);
    ctx.fillStyle = 'rgba(238,246,240,0.8)';
    ctx.fill();
    ctx.fillStyle = fill;
    ctx.fillRect(x - 13, 288, 26, 25);
    if (cork) {
      rr(ctx, x - 12, 244, 24, 16, 4);
      ctx.fillStyle = '#c19a63';
      ctx.fill();
    } else {
      ellipse(ctx, x, 260, 14, 4, '#3d2a1c');
    }
  };
  jar(168, '#b84a6e', true);
  jar(214, '#e0a458', v === 0);
  jar(260, '#57875a', true);

  // orchids: the middle one loses a bloom (difference: orchid-bloom)
  orchid(ctx, 318, 316, 0.92, v === 0 ? 5 : 4, '#e87fa8');
  orchid(ctx, 140, 316, 0.78, 4, '#f3e3ee');
  orchid(ctx, 486, 316, 0.82, 4, '#c97bb8');

  // books at the left end (difference: book)
  const book = (x, y, w, h, cover, title) => {
    rr(ctx, x, y, w, h, 3);
    ctx.fillStyle = cover;
    ctx.fill();
    ctx.fillStyle = 'rgba(246,236,215,0.85)';
    ctx.fillRect(x + 5, y + 8, w - 10, 3);
    ctx.fillRect(x + 5, y + h - 12, w - 10, 3);
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#f6ecd7';
    ctx.font = '700 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 0, 3);
    ctx.restore();
  };
  book(52, 252, 26, 64, '#33523a', 'FERNS');
  book(80, 244, 28, 72, v === 0 ? '#4d7c4f' : '#7a3b5e', 'ORCHIDS');
  book(110, 258, 24, 58, '#a85438', 'SOIL');

  // teapot and cup (difference: teapot-steam)
  if (v === 0) {
    ctx.strokeStyle = 'rgba(246,236,215,0.85)';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    for (const dx of [-8, 8]) {
      ctx.beginPath();
      ctx.moveTo(452 + dx, 292);
      ctx.bezierCurveTo(444 + dx, 278, 460 + dx, 270, 452 + dx, 254);
      ctx.stroke();
    }
  }
  ellipse(ctx, 452, 318, 34, 7, 'rgba(0,0,0,0.25)');
  ctx.beginPath();
  ctx.arc(452, 302, 26, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(478, 322, 452, 322);
  ctx.quadraticCurveTo(426, 322, 426, 302);
  ctx.closePath();
  ctx.fillStyle = '#5d7f8c';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(430, 298); ctx.lineTo(406, 284); ctx.lineTo(412, 276); ctx.lineTo(434, 288);
  ctx.closePath();
  ctx.fillStyle = '#4a6875';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(482, 300, 13, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = '#4a6875';
  ctx.lineWidth = 5;
  ctx.stroke();
  circle(ctx, 452, 278, 6, '#e8b13c');
  rr(ctx, 398, 304, 24, 13, 4);
  ctx.fillStyle = '#f6ecd7';
  ctx.fill();
  ctx.fillStyle = '#b84a6e';
  ctx.fillRect(398, 304, 24, 4);
}

function underBench(ctx, v) {
  // gloves on the lower shelf (difference: glove)
  const glove = (x, flip, stripes) => {
    ctx.save();
    ctx.translate(x, 404);
    ctx.scale(flip, 1);
    ctx.fillStyle = '#c96f4a';
    rr(ctx, -16, -6, 32, 34, 9);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      rr(ctx, -15 + i * 8.4, -26 + (i === 1 || i === 2 ? -4 : 0), 7.4, 24, 3.6);
      ctx.fill();
    }
    ellipse(ctx, 20, 8, 7, 13, '#c96f4a', 0.7);
    ctx.fillStyle = '#f6ecd7';
    for (let i = 0; i < stripes; i++) ctx.fillRect(-16, 16 + i * 7, 32, 4);
    ctx.restore();
  };
  glove(168, 1, 2);
  glove(214, -1, v === 0 ? 2 : 1);
  // crate of bulbs and a stack of spare pots
  rr(ctx, 300, 404, 108, 52, 5);
  ctx.fillStyle = '#8a6844';
  ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,12,0.55)';
  ctx.lineWidth = 3;
  for (const y of [420, 438]) line(ctx, 300, y, 408, y, 'rgba(40,24,12,0.55)', 3);
  for (let i = 0; i < 5; i++) {
    const bx = 318 + i * 19;
    ellipse(ctx, bx, 404, 9, 12, '#e8dcc0');
    leaf(ctx, bx, 394, 15, -1.9, GREENS[2], 0.4);
    leaf(ctx, bx, 394, 15, -1.2, GREENS[1], 0.4);
  }
  pot(ctx, 470, 424, 52, 34, '#a85438', 1);
  pot(ctx, 470, 404, 46, 30, '#c96f4a', 0);
  pot(ctx, 470, 386, 40, 26, '#b85f3e', 1);
}

export function paintOrchid(ctx, v) {
  shedWalls(ctx);
  pegboard(ctx, v);
  lampAndHerbs(ctx, v);
  bench(ctx, v);
  underBench(ctx, v);
  // warm dusk vignette
  const vig = ctx.createRadialGradient(288, 240, 180, 288, 249, 420);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(24,12,6,0.34)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 576, 498);
  grain(ctx, 576, 498, 987, 0.05);
}
