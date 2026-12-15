// Drawing The Double Greenhouse: the deep-green frame, header with the big
// "still hiding" counter and timer bar, the two picture panels with their
// gold found-rings, the footer of found labels, and the menu / clear / over /
// win overlays. Painting the scenes themselves lives in art-*.js.

import { FIELD, FONT_DISPLAY, FONT_UI, PALETTE, PANEL } from './config.js';
import { SCREEN_CLEAR, SCREEN_MENU, SCREEN_OVER, SCREEN_WIN } from './engine.js';
import { SCENES, TOTAL_DIFFERENCES } from './scenes.js';
import { circle, ellipse, flower, leaf, line, rr } from './art.js';
import { paintMorning } from './art-morning.js';
import { paintOrchid } from './art-orchid.js';
import { paintMoonlit } from './art-moonlit.js';

const PAINTERS = { morning: paintMorning, orchid: paintOrchid, moonlit: paintMoonlit };

/** Clickable rectangles the input layer reads back after each frame. */
export const buttons = [];

function button(ctx, id, x, y, w, h, label, opts = {}) {
  const { fill = PALETTE.terracotta, text = '#fff8ea', font = 17, disabled = false } = opts;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = disabled ? '#5a6b58' : fill;
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  rr(ctx, x, y, w, h / 2, h / 4);
  ctx.fill();
  ctx.fillStyle = disabled ? '#c9d2c2' : text;
  ctx.font = `700 ${font}px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  if (!disabled) buttons.push({ id, x, y, w, h });
}

function panelFrame(ctx, x, label) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  rr(ctx, x - 6, PANEL.y - 6, PANEL.width + 12, PANEL.height + 12, 20);
  ctx.fillStyle = '#f0e2c4';
  ctx.fill();
  ctx.restore();
  rr(ctx, x - 6, PANEL.y - 6, PANEL.width + 12, PANEL.height + 12, 20);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  // little brass plate naming each picture
  rr(ctx, x + PANEL.width / 2 - 74, PANEL.y - 17, 148, 24, 12);
  ctx.fillStyle = '#7a4b2a';
  ctx.fill();
  ctx.fillStyle = '#f6ecd7';
  ctx.font = `700 13px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + PANEL.width / 2, PANEL.y - 4);
}

function drawScene(ctx, game, panelX, variant) {
  ctx.save();
  rr(ctx, panelX, PANEL.y, PANEL.width, PANEL.height, 14);
  ctx.clip();
  ctx.translate(panelX, PANEL.y);
  PAINTERS[game.scene.id](ctx, variant);
  // found rings on both pictures
  for (const diff of game.scene.differences) {
    if (!game.found.has(diff.id)) continue;
    const pulse = 1 + Math.sin(game.now * 3.2 + diff.x) * 0.045;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, (diff.r * 0.78 + 8) * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,217,104,0.95)';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, (diff.r * 0.78 + 8) * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(122,75,42,0.85)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // check badge at the ring's shoulder
    const bx = diff.x + (diff.r * 0.78 + 6) * 0.72;
    const by = diff.y - (diff.r * 0.78 + 6) * 0.72;
    circle(ctx, bx, by, 12, PALETTE.gold);
    ctx.strokeStyle = '#7a4b2a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 5.5, by + 0.5);
    ctx.lineTo(bx - 1.5, by + 4.5);
    ctx.lineTo(bx + 6, by - 4.5);
    ctx.strokeStyle = '#4a2f14';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  // hint ring: a shrinking dashed circle around one hiding difference
  if (game.hintId) {
    const diff = game.scene.differences.find((d) => d.id === game.hintId);
    if (diff) {
      const left = Math.max(0, game.hintUntil - game.now);
      const radius = diff.r + 14 + left * 46;
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,120,160,0.95)';
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 9]);
      ctx.lineDashOffset = -game.now * 40;
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // wrong-mark ripples
  for (const ripple of game.ripples) {
    const age = game.now - ripple.born;
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, 10 + age * 70, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(216,79,61,${0.85 - age * 1.4})`;
    ctx.lineWidth = 4;
    ctx.stroke();
    const s = 9;
    line(ctx, ripple.x - s, ripple.y - s, ripple.x + s, ripple.y + s, 'rgba(216,79,61,0.95)', 4.4);
    line(ctx, ripple.x + s, ripple.y - s, ripple.x - s, ripple.y + s, 'rgba(216,79,61,0.95)', 4.4);
  }
  // sparkle burst on a find
  for (const p of game.particles) {
    const age = Math.min(1, Math.max(0, (game.now - p.born) / p.life));
    circle(ctx, p.x, p.y, Math.max(0.4, p.size * (1 - age * 0.6)), `rgba(255,217,104,${1 - age})`);
  }
  ctx.restore();
}

function header(ctx, game) {
  ctx.fillStyle = PALETTE.cream;
  ctx.font = `700 30px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('The Double Greenhouse', 34, 34);
  ctx.fillStyle = PALETTE.sage;
  ctx.font = `600 15px ${FONT_UI}`;
  ctx.fillText(game.screen === SCREEN_MENU ? 'A spot-the-difference hunt in three glasshouses' : game.scene.name, 36, 66);

  // the big still-hiding counter, centre stage
  const cx = FIELD.width / 2;
  rr(ctx, cx - 118, 12, 236, 72, 18);
  ctx.fillStyle = '#f6ecd7';
  ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.fillStyle = PALETTE.clay;
  ctx.font = `800 40px ${FONT_UI}`;
  ctx.textAlign = 'center';
  const remaining = game.screen === SCREEN_MENU ? TOTAL_DIFFERENCES : game.remaining;
  ctx.fillText(String(remaining), cx - 52, 50);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 16px ${FONT_UI}`;
  ctx.textAlign = 'left';
  ctx.fillText('still', cx - 8, 38);
  ctx.fillText('hiding', cx - 8, 58);
  // progress dots under the counter
  const total = game.screen === SCREEN_MENU ? TOTAL_DIFFERENCES : game.scene.differences.length;
  const foundN = game.screen === SCREEN_MENU ? 0 : game.foundCount;
  const dotGap = Math.min(17, 200 / Math.max(1, total - 1));
  const startX = cx - ((total - 1) * dotGap) / 2;
  for (let i = 0; i < total; i++) {
    circle(ctx, startX + i * dotGap, 76, 4.6, i < foundN ? PALETTE.gold : 'rgba(34,48,31,0.22)');
  }

  // score, streak, hints on the right
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.cream;
  ctx.font = `800 26px ${FONT_UI}`;
  ctx.fillText(game.score.toLocaleString('en-US'), FIELD.width - 34, 32);
  ctx.fillStyle = PALETTE.sage;
  ctx.font = `600 13px ${FONT_UI}`;
  ctx.fillText(game.best ? `score · best ${game.best.toLocaleString('en-US')}` : 'score', FIELD.width - 34, 56);
  if (game.streak >= 2 && game.screen !== SCREEN_MENU) {
    ctx.fillStyle = PALETTE.goldBright;
    ctx.font = `800 16px ${FONT_UI}`;
    ctx.fillText(`streak ×${game.streak}`, FIELD.width - 34, 78);
  }

  // timer bar across the top of the panels
  if (game.screen !== SCREEN_MENU) {
    const frac = Math.max(0, game.timeLeft / game.scene.seconds);
    const urgent = game.timeLeft <= 30;
    rr(ctx, 34, 92, FIELD.width - 68, 9, 4.5);
    ctx.fillStyle = 'rgba(246,236,215,0.18)';
    ctx.fill();
    if (frac > 0) {
      rr(ctx, 34, 92, (FIELD.width - 68) * frac, 9, 4.5);
      ctx.fillStyle = urgent ? PALETTE.danger : PALETTE.gold;
      ctx.fill();
    }
    const secs = Math.ceil(game.timeLeft);
    ctx.fillStyle = urgent ? '#ffb3a6' : PALETTE.cream;
    ctx.font = `800 17px ${FONT_UI}`;
    ctx.textAlign = 'left';
    ctx.fillText(`⏱ ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, 34, 84);
    if (urgent && game.screen === 'play') {
      const pulse = 0.10 + Math.sin(game.now * 5) * 0.05;
      ctx.strokeStyle = `rgba(216,79,61,${pulse + 0.16})`;
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, FIELD.width - 10, FIELD.height - 10);
    }
  }
}

function footer(ctx, game, cursor) {
  const y = 626;
  // toast line: what just happened, in words
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  if (game.toast && game.now < game.toastUntil) {
    ctx.fillStyle = PALETTE.goldBright;
    ctx.font = `700 19px ${FONT_UI}`;
    ctx.fillText(game.toast, 34, y + 16);
  } else {
    ctx.fillStyle = PALETTE.sage;
    ctx.font = `600 16px ${FONT_UI}`;
    ctx.fillText('Click either picture where they differ · H hint · arrows + Enter mark · M mute', 34, y + 16);
  }
  // found labels as chips
  let chipX = 34;
  ctx.font = `600 13.5px ${FONT_UI}`;
  for (const diff of game.scene.differences) {
    if (!game.found.has(diff.id)) continue;
    const label = `✓ ${diff.label}`;
    const w = ctx.measureText(label).width + 22;
    if (chipX + w > 880) break;
    rr(ctx, chipX, y + 38, w, 26, 13);
    ctx.fillStyle = 'rgba(246,236,215,0.14)';
    ctx.fill();
    ctx.fillStyle = PALETTE.cream;
    ctx.fillText(label, chipX + 11, y + 52);
    chipX += w + 8;
  }
  if (game.screen === 'play') {
    button(ctx, 'hint', 916, y + 30, 150, 40, `Hint · ${game.hintsLeft} left`, { fill: PALETTE.berry, font: 16 });
    button(ctx, 'restart', 1080, y + 30, 166, 40, 'Restart scene', { fill: PALETTE.moss, font: 16 });
  }
  // keyboard cursor crosshair
  if (cursor && cursor.active && game.screen === 'play') {
    const { x, y: cy } = cursor;
    ctx.beginPath();
    ctx.arc(x, cy, 17, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,217,104,0.95)';
    ctx.lineWidth = 3;
    ctx.stroke();
    line(ctx, x - 24, cy, x - 8, cy, 'rgba(255,217,104,0.95)', 3);
    line(ctx, x + 8, cy, x + 24, cy, 'rgba(255,217,104,0.95)', 3);
    line(ctx, x, cy - 24, x, cy - 8, 'rgba(255,217,104,0.95)', 3);
    line(ctx, x, cy + 8, x, cy + 24, 'rgba(255,217,104,0.95)', 3);
    circle(ctx, x, cy, 2.6, PALETTE.goldBright);
  }
}

function overlayCard(ctx, w, h) {
  ctx.fillStyle = 'rgba(16,26,18,0.62)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  const x = (FIELD.width - w) / 2, y = (FIELD.height - h) / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  rr(ctx, x, y, w, h, 24);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.restore();
  rr(ctx, x, y, w, h, 24);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  return { x, y };
}

function stars(ctx, cx, y, count) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 54;
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const a = -Math.PI / 2 + (p * Math.PI) / 5;
      const r = p % 2 === 0 ? 21 : 9;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (p === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = i < count ? PALETTE.gold : 'rgba(34,48,31,0.16)';
    ctx.fill();
    ctx.strokeStyle = i < count ? '#a8781c' : 'rgba(34,48,31,0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function menu(ctx, game) {
  // dim the first scene behind the menu so the pictures still sell the game
  ctx.fillStyle = 'rgba(16,26,18,0.45)';
  ctx.fillRect(0, 96, FIELD.width, FIELD.height - 96);
  const { x, y } = overlayCard(ctx, 860, 452);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 40px ${FONT_DISPLAY}`;
  ctx.fillText('Two pictures. One is lying.', FIELD.width / 2, y + 58);
  ctx.fillStyle = '#5d6b52';
  ctx.font = `600 17px ${FONT_UI}`;
  ctx.fillText('Hunt 24 differences across three glasshouses before the light runs out.', FIELD.width / 2, y + 92);
  ctx.fillText('Wrong marks cost 5 seconds. Hints ring a hiding difference for 150 points.', FIELD.width / 2, y + 118);

  SCENES.forEach((scene, i) => {
    const cardX = x + 36 + i * 272;
    const cardY = y + 146;
    const locked = i > game.unlocked;
    rr(ctx, cardX, cardY, 252, 196, 16);
    ctx.fillStyle = locked ? '#e3dcc8' : ['#eef3df', '#f3e6d8', '#e2e6f2'][i];
    ctx.fill();
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 2;
    ctx.stroke();
    // mini scene motif
    ctx.save();
    rr(ctx, cardX + 14, cardY + 14, 224, 84, 10);
    ctx.clip();
    ctx.translate(cardX + 14, cardY + 14 - 52);
    ctx.scale(224 / PANEL.width, 224 / PANEL.width);
    PAINTERS[scene.id](ctx, 0);
    ctx.restore();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 18px ${FONT_DISPLAY}`;
    ctx.fillText(scene.short, cardX + 126, cardY + 122);
    ctx.fillStyle = '#5d6b52';
    ctx.font = `600 14px ${FONT_UI}`;
    ctx.fillText(`${scene.differences.length} differences · ${scene.seconds} seconds`, cardX + 126, cardY + 146);
    button(ctx, `scene-${i}`, cardX + 46, cardY + 158, 160, 30, locked ? 'Locked' : i === 0 ? 'Start hunting' : 'Play scene', { font: 15, disabled: locked });
  });
  ctx.fillStyle = '#5d6b52';
  ctx.font = `600 15px ${FONT_UI}`;
  ctx.fillText(game.best ? `Best score so far: ${game.best.toLocaleString('en-US')} · click a scene, or press Enter` : 'Click a scene, or press Enter to start', FIELD.width / 2, y + 452 - 34);
}

function endCard(ctx, game) {
  const clear = game.screen === SCREEN_CLEAR;
  const win = game.screen === SCREEN_WIN;
  const { y } = overlayCard(ctx, 620, 392);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 38px ${FONT_DISPLAY}`;
  ctx.fillText(win ? 'Every difference found!' : clear ? 'Scene clear!' : 'The light ran out', FIELD.width / 2, y + 60);
  if (clear || win) stars(ctx, FIELD.width / 2, y + 112, game.stars());
  ctx.fillStyle = '#5d6b52';
  ctx.font = `600 17px ${FONT_UI}`;
  const lines = win
    ? [`All ${TOTAL_DIFFERENCES} differences across the three glasshouses, spotted.`,
       `Misses ${game.misses} · hints used ${game.hintsUsed} · time to spare ${Math.ceil(game.timeLeft)}s`]
    : clear
      ? [`${game.scene.short} is honest again — ${game.foundCount} of ${game.scene.differences.length} found.`,
         `Misses ${game.misses} · hints used ${game.hintsUsed} · ${Math.ceil(game.timeLeft)}s to spare`]
      : [`${game.remaining} differences are still hiding in the ${game.scene.short}.`,
         `You found ${game.foundCount} of ${game.scene.differences.length}. The plants keep their secrets — this time.`];
  lines.forEach((text, i) => ctx.fillText(text, FIELD.width / 2, y + 156 + i * 27));
  ctx.fillStyle = PALETTE.clay;
  ctx.font = `800 30px ${FONT_UI}`;
  ctx.fillText(`Score ${game.score.toLocaleString('en-US')}`, FIELD.width / 2, y + 232);
  if (game.best > 0) {
    ctx.fillStyle = '#5d6b52';
    ctx.font = `600 15px ${FONT_UI}`;
    ctx.fillText(`Best ${game.best.toLocaleString('en-US')}`, FIELD.width / 2, y + 260);
  }
  if (clear) button(ctx, 'next', FIELD.width / 2 - 230, y + 292, 220, 48, 'Next scene →', { font: 18 });
  if (win) button(ctx, 'again', FIELD.width / 2 - 230, y + 292, 220, 48, 'Hunt again', { font: 18 });
  if (game.screen === SCREEN_OVER) button(ctx, 'retry', FIELD.width / 2 - 230, y + 292, 220, 48, 'Try again', { font: 18 });
  button(ctx, 'menu', FIELD.width / 2 + 10, y + 292, 220, 48, 'Scene menu', { fill: PALETTE.moss, font: 18 });
}

/** Paint one frame. `cursor` is the keyboard crosshair in stage coordinates. */
export function render(ctx, game, cursor) {
  buttons.length = 0;
  // frame backdrop: deep green with a soft radial light and corner leaves
  const bg = ctx.createRadialGradient(FIELD.width / 2, 300, 120, FIELD.width / 2, 360, 860);
  bg.addColorStop(0, '#2a4a2e');
  bg.addColorStop(1, '#16281a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  for (const [x, y, a] of [[8, 716, -0.7], [52, 724, -1.1], [1272, 716, -2.45], [1228, 724, -2.05]]) {
    leaf(ctx, x, y, 86, a, 'rgba(87,135,90,0.35)', 0.3);
  }
  flower(ctx, 1252, 676, 13, 'rgba(232,127,168,0.8)');
  flower(ctx, 34, 706, 11, 'rgba(246,236,215,0.55)');

  const shakeX = game.shake > 0 ? Math.sin(game.now * 70) * game.shake * 14 : 0;
  ctx.save();
  ctx.translate(shakeX, 0);
  header(ctx, game);
  panelFrame(ctx, PANEL.leftX, 'THE ORIGINAL');
  panelFrame(ctx, PANEL.rightX, 'THE IMPOSTOR');
  drawScene(ctx, game, PANEL.leftX, 0);
  drawScene(ctx, game, PANEL.rightX, 1);
  // centre spine: an equals sign that turns into a question while hunting
  circle(ctx, FIELD.width / 2, PANEL.y + PANEL.height / 2, 27, '#f6ecd7');
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(FIELD.width / 2, PANEL.y + PANEL.height / 2, 27, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = PALETTE.clay;
  ctx.font = `800 30px ${FONT_DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(game.remaining === 0 && game.screen !== SCREEN_MENU ? '=' : '?', FIELD.width / 2, PANEL.y + PANEL.height / 2 + 2);
  footer(ctx, game, cursor);
  ctx.restore();

  if (game.screen === SCREEN_MENU) menu(ctx, game);
  if (game.screen === SCREEN_CLEAR || game.screen === SCREEN_OVER || game.screen === SCREEN_WIN) endCard(ctx, game);
  ellipse(ctx, 0, 0, 0, 0, null);
}
