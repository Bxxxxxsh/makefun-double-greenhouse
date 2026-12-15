// Scene 3 — Moonlit Conservatory. String lights, a telescope, candles and a
// monstera by night. Variant 1 hides nine differences, the subtlest set.

import { butterfly, cat, circle, ellipse, flower, grain, leaf, line, pot, rr, seeded } from './art.js';

const GREENS = ['#22402e', '#2f5740', '#3f7050'];

function nightWindows(ctx, v) {
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#141d38');
  sky.addColorStop(0.7, '#23365c');
  sky.addColorStop(1, '#33506b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 576, 498);
  // stars, same in both pictures
  const rand = seeded(4242);
  for (let i = 0; i < 130; i++) {
    const x = rand() * 576, y = rand() * 300, r = rand() * 1.7 + 0.5;
    circle(ctx, x, y, r, `rgba(255,246,214,${0.35 + rand() * 0.6})`);
  }
  // moon (difference: moon — the crescent flips)
  circle(ctx, 486, 76, 30, '#f6ecd7');
  circle(ctx, v === 0 ? 472 : 500, 68, 26, '#1a2748');
  const halo = ctx.createRadialGradient(486, 76, 24, 486, 76, 92);
  halo.addColorStop(0, 'rgba(246,236,215,0.28)');
  halo.addColorStop(1, 'rgba(246,236,215,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(390, 0, 186, 180);
  // rooftops and a far tower
  ctx.fillStyle = '#101a30';
  ctx.beginPath();
  ctx.moveTo(0, 330); ctx.lineTo(70, 282); ctx.lineTo(140, 330);
  ctx.lineTo(210, 292); ctx.lineTo(300, 330); ctx.lineTo(392, 286);
  ctx.lineTo(470, 330); ctx.lineTo(576, 296); ctx.lineTo(576, 340); ctx.lineTo(0, 340);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(96, 232, 26, 66);
  ctx.beginPath();
  ctx.moveTo(90, 232); ctx.lineTo(109, 204); ctx.lineTo(128, 232);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd968';
  ctx.fillRect(104, 248, 9, 12);
  ctx.fillRect(430, 312, 8, 10);
  ctx.fillRect(238, 314, 8, 10);
  // window mullions
  ctx.strokeStyle = '#1d3320';
  ctx.lineWidth = 7;
  for (const x of [14, 196, 378]) {
    ctx.beginPath();
    ctx.moveTo(x, 340);
    ctx.lineTo(x, 120);
    ctx.arc(x + 82, 120, 82, Math.PI, 0);
    ctx.lineTo(x + 164, 340);
    ctx.stroke();
    line(ctx, x + 82, 40, x + 82, 340, '#1d3320', 4);
    line(ctx, x, 200, x + 164, 200, '#1d3320', 4);
    line(ctx, x, 276, x + 164, 276, '#1d3320', 4);
  }
  // floor
  ctx.fillStyle = '#24382c';
  ctx.fillRect(0, 340, 576, 158);
  for (let x = -60; x < 640; x += 72) line(ctx, x, 498, x + 40, 340, 'rgba(0,0,0,0.28)', 2);
  line(ctx, 0, 398, 576, 398, 'rgba(0,0,0,0.28)', 2);
  line(ctx, 0, 452, 576, 452, 'rgba(0,0,0,0.28)', 2);
}

function stringLights(ctx, v) {
  // two sagging swags of bulbs (difference: bulb — one burns out)
  const swag = (x1, x2, y, sag, count, deadIndex) => {
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.quadraticCurveTo((x1 + x2) / 2, y + sag * 2, x2, y);
    ctx.strokeStyle = 'rgba(10,16,12,0.8)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const bx = x1 + (x2 - x1) * t;
      const by = y + sag * 2 * 2 * t * (1 - t) + 8;
      line(ctx, bx, by - 8, bx, by, 'rgba(10,16,12,0.8)', 2);
      const dead = i === deadIndex;
      if (!dead) {
        const glow = ctx.createRadialGradient(bx, by + 6, 2, bx, by + 6, 30);
        glow.addColorStop(0, 'rgba(255,205,110,0.55)');
        glow.addColorStop(1, 'rgba(255,205,110,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(bx - 30, by - 24, 60, 60);
      }
      circle(ctx, bx, by + 6, 6.4, dead ? '#5a6068' : '#ffd968');
      circle(ctx, bx - 2, by + 3.6, 2, dead ? '#7d838c' : '#fff3c4');
    }
  };
  swag(6, 300, 30, 34, 7, v === 1 ? 3 : -1);
  swag(276, 570, 22, 30, 7, -1);
}

function monstera(ctx, v) {
  // big split leaves on the left (difference: monstera — a new hole)
  const bigLeaf = (x, y, len, angle, holes) => {
    leaf(ctx, x, y, len, angle, GREENS[1], 0.52);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = '#1c2f4a';
    for (const [hx, hy, hr] of holes) ellipse(ctx, hx, hy, hr, hr * 0.55, '#1c2f4a', 0.3);
    ctx.restore();
  };
  line(ctx, 128, 392, 118, 300, GREENS[0], 6);
  line(ctx, 128, 392, 168, 286, GREENS[0], 5);
  line(ctx, 128, 392, 84, 310, GREENS[0], 5);
  const holes = v === 0
    ? [[52, -14, 9], [76, 10, 8], [34, 16, 7]]
    : [[52, -14, 9], [76, 10, 8], [34, 16, 7], [66, -26, 8]];
  bigLeaf(118, 300, 118, -1.95, holes);
  bigLeaf(168, 286, 104, -1.15, [[46, -10, 8], [68, 12, 7]]);
  bigLeaf(84, 310, 92, -2.6, [[40, 8, 7], [62, -12, 7]]);
  pot(ctx, 128, 392, 76, 60, '#7a4b2a', 1);
}

function candlesAndBooks(ctx, v) {
  // side table with candles (difference: candle) and a stack of books
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(52, 398, 118, 10);
  ctx.fillRect(64, 408, 9, 52);
  ctx.fillRect(148, 408, 9, 52);
  const candle = (x, h, lit) => {
    rr(ctx, x - 9, 398 - h, 18, h, 4);
    ctx.fillStyle = '#f0e4c8';
    ctx.fill();
    ctx.fillStyle = '#d9c9a4';
    ctx.fillRect(x - 9, 398 - h, 18, 6);
    if (lit) {
      const glow = ctx.createRadialGradient(x, 398 - h - 12, 2, x, 398 - h - 12, 44);
      glow.addColorStop(0, 'rgba(255,190,90,0.65)');
      glow.addColorStop(1, 'rgba(255,190,90,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x - 44, 398 - h - 56, 88, 88);
      ellipse(ctx, x, 398 - h - 11, 5, 10, '#ffb84d');
      ellipse(ctx, x, 398 - h - 8, 2.6, 5.6, '#fff3c4');
    } else {
      line(ctx, x, 398 - h - 2, x + 3, 398 - h - 12, 'rgba(200,205,215,0.8)', 2);
    }
  };
  candle(96, 42, v === 0);
  candle(126, 30, true);
  candle(150, 50, true);
  // books under the table
  const bookRow = (y, w, cover, title) => {
    rr(ctx, 66, y, w, 17, 3);
    ctx.fillStyle = cover;
    ctx.fill();
    ctx.fillStyle = '#f6ecd7';
    ctx.font = '700 10px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(title, 76, y + 12);
  };
  bookRow(436, 96, '#33523a', 'STAR ATLAS');
  bookRow(455, 84, '#7a3b5e', 'MOON GARDEN');
  bookRow(474, 90, '#33506b', 'NIGHT FERNS');
}

function telescopeAndGlobe(ctx, v) {
  // telescope on a tripod (difference: telescope — it tilts down)
  const tilt = v === 0 ? -0.62 : -0.34;
  ctx.save();
  ctx.translate(430, 300);
  ctx.rotate(tilt);
  rr(ctx, -70, -15, 140, 30, 13);
  ctx.fillStyle = '#8a5a34';
  ctx.fill();
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(-70, -15, 16, 30);
  ctx.fillRect(28, -15, 10, 30);
  ctx.fillRect(58, -13, 14, 26);
  ellipse(ctx, 72, 0, 5, 13, '#bfe0e8');
  rr(ctx, -92, -8, 24, 16, 6);
  ctx.fillStyle = '#5d3d22';
  ctx.fill();
  ctx.restore();
  circle(ctx, 430, 318, 10, '#c9973f');
  line(ctx, 430, 326, 388, 428, '#5d3d22', 7);
  line(ctx, 430, 326, 430, 432, '#5d3d22', 7);
  line(ctx, 430, 326, 474, 428, '#5d3d22', 7);
  // globe on a stand (difference: globe — a continent drifts)
  line(ctx, 516, 442, 516, 462, '#5d3d22', 6);
  ellipse(ctx, 516, 466, 30, 8, '#5d3d22');
  ctx.save();
  ctx.beginPath();
  ctx.arc(516, 404, 36, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#33506b';
  ctx.fillRect(480, 368, 72, 72);
  ctx.fillStyle = '#57875a';
  ellipse(ctx, 500, 388, 17, 12, '#57875a', 0.5);
  ellipse(ctx, 528, 420, 14, 10, '#57875a', -0.4);
  ellipse(ctx, v === 0 ? 534 : 506, v === 0 ? 388 : 428, 11, 8, '#6fa06b', 0.3);
  ctx.strokeStyle = 'rgba(246,236,215,0.35)';
  ctx.lineWidth = 1.6;
  for (const dx of [-22, 0, 22]) {
    ctx.beginPath();
    ctx.ellipse(516, 404, Math.max(4, 36 - Math.abs(dx) * 1.1), 36, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(516, 404, 36, 0, Math.PI * 2);
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(516, 404, 42, Math.PI * 0.7, Math.PI * 1.75);
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 4;
  ctx.stroke();
}

function cushionCatAndFlower(ctx, v) {
  // round cushion with gold dots (difference: cushion)
  ellipse(ctx, 268, 456, 104, 30, '#7a3b5e');
  ellipse(ctx, 268, 448, 104, 30, '#8c4670');
  const dots = [[-70, -6], [-34, 6], [4, -10], [42, 4], [74, -6], [-52, 12], [24, 14]];
  dots.forEach(([dx, dy], i) => {
    if (v === 1 && i === 2) return;
    circle(ctx, 268 + dx, 448 + dy, 4.6, '#e8b13c');
  });
  cat(ctx, 268, 430, 0.92, '#8d9291', false);
  // night flower in a blue pot (difference: night-flower)
  line(ctx, 356, 448, 356, 414, GREENS[1], 4);
  leaf(ctx, 356, 440, 30, -2.7, GREENS[1], 0.4);
  leaf(ctx, 356, 440, 30, -0.45, GREENS[2], 0.4);
  if (v === 0) {
    flower(ctx, 356, 408, 19, '#f3e3ee', '#e8b13c');
  } else {
    ellipse(ctx, 356, 408, 11, 19, '#c97bb8');
    ctx.beginPath();
    ctx.moveTo(356, 390);
    ctx.quadraticCurveTo(348, 408, 356, 426);
    ctx.quadraticCurveTo(364, 408, 356, 390);
    ctx.strokeStyle = 'rgba(90,40,80,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  pot(ctx, 356, 448, 48, 36, '#33506b', 1);
}

export function paintMoonlit(ctx, v) {
  nightWindows(ctx, v);
  stringLights(ctx, v);
  monstera(ctx, v);
  candlesAndBooks(ctx, v);
  telescopeAndGlobe(ctx, v);
  cushionCatAndFlower(ctx, v);
  // moth over the cushion, trading gold for violet (difference: moth)
  butterfly(ctx, 300, 170, 0.95, v === 0 ? '#e0a458' : '#8c6fc9', '#f6ecd7');
  butterfly(ctx, 120, 120, 0.55, '#c9d4e8', '#33506b');
  grain(ctx, 576, 498, 31337, 0.04);
}
