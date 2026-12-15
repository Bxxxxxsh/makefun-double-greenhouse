// The Double Greenhouse — boot, the animation loop, and wiring between the
// engine, the renderer, the input layer and the synthesized sound.

import { BEST_KEY, FIELD, UNLOCK_KEY } from './config.js';
import { Greenhouse, SCREEN_CLEAR, SCREEN_MENU, SCREEN_OVER, SCREEN_PLAY, SCREEN_WIN } from './engine.js';
import { KeyboardCursor, buttonAt, panelPoint, toStage } from './input.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { sound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const game = new Greenhouse();
const cursor = new KeyboardCursor();

game.best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
game.unlocked = Math.min(2, Number(localStorage.getItem(UNLOCK_KEY) || 0) || 0);

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const staged = shot ? stageShot(shot, game) : false;

function persist() {
  localStorage.setItem(BEST_KEY, String(game.best));
  localStorage.setItem(UNLOCK_KEY, String(game.unlocked));
}

function announce() {
  status.textContent = game.screen === SCREEN_MENU
    ? 'The Double Greenhouse menu. Choose a scene to start hunting differences.'
    : `${game.scene.short}. ${game.remaining} differences still hiding. Score ${game.score}.`;
}

function act(id) {
  sound.click();
  if (id.startsWith('scene-')) game.startCampaign(Number(id.slice(6)));
  else if (id === 'hint') { if (game.hint()) sound.hint(); }
  else if (id === 'restart' || id === 'retry') game.retryScene();
  else if (id === 'next') game.nextScene();
  else if (id === 'again') game.startCampaign(0);
  else if (id === 'menu') game.toMenu();
  persist();
  announce();
}

function markAt(point) {
  const local = panelPoint(point);
  if (!local) return;
  const before = game.screen;
  const result = game.mark(local.x, local.y);
  if (result === 'found') {
    if (game.screen === SCREEN_CLEAR) sound.clear();
    else if (game.screen === SCREEN_WIN) sound.win();
    else sound.found(game.streak);
  } else if (result === 'miss') {
    sound.miss();
    if (game.screen === SCREEN_OVER) sound.over();
  }
  if (before !== game.screen) persist();
  announce();
}

canvas.addEventListener('pointerdown', (event) => {
  const point = toStage(canvas, event);
  const id = buttonAt(point);
  if (id) { act(id); return; }
  if (game.screen === SCREEN_PLAY) markAt(point);
});

window.addEventListener('keydown', (event) => {
  cursor.keyDown(event.code);
  if (event.code.startsWith('Arrow') || event.code === 'Space') event.preventDefault();
  if (event.repeat) return;
  if (event.code === 'KeyH') act('hint');
  else if (event.code === 'KeyM') game.say(sound.toggle() ? 'Sound off' : 'Sound on');
  else if (event.code === 'KeyR' && game.screen !== SCREEN_MENU) act('restart');
  else if (event.code === 'Enter' || event.code === 'Space') {
    if (game.screen === SCREEN_MENU) act('scene-0');
    else if (game.screen === SCREEN_CLEAR) act('next');
    else if (game.screen === SCREEN_OVER) act('retry');
    else if (game.screen === SCREEN_WIN) act('again');
    else markAt({ x: cursor.x, y: cursor.y });
  } else if (event.code === 'Escape') act('menu');
});
window.addEventListener('keyup', (event) => cursor.keyUp(event.code));

function resize() {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  canvas.width = Math.round(FIELD.width * scale * (window.devicePixelRatio || 1));
  canvas.height = Math.round(FIELD.height * scale * (window.devicePixelRatio || 1));
  canvas.style.width = `${Math.round(FIELD.width * scale)}px`;
  canvas.style.height = `${Math.round(FIELD.height * scale)}px`;
}
window.addEventListener('resize', resize);
resize();
announce();

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!staged) {
    game.step(dt);
    cursor.step(dt);
  }
  const sx = canvas.width / FIELD.width;
  ctx.setTransform(sx, 0, 0, sx, 0, 0);
  render(ctx, game, cursor);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Exposed for play-testing in the console (window.doubleGreenhouse.mark(x, y)
// and friends); the game itself never reads it back.
window.doubleGreenhouse = game;
