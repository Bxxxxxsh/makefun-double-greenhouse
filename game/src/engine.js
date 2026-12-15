// The rules of The Double Greenhouse, kept free of the DOM so they can be
// tested in Node: scenes, marks, streaks, hints, the clock and the score.

import { CLICK_SLACK, HINT_COST, HINT_SECONDS, HINTS_PER_SCENE, SCORE, WRONG_TIME_PENALTY } from './config.js';
import { SCENES } from './scenes.js';

export const SCREEN_MENU = 'menu';
export const SCREEN_PLAY = 'play';
export const SCREEN_CLEAR = 'clear';
export const SCREEN_OVER = 'over';
export const SCREEN_WIN = 'win';

export class Greenhouse {
  constructor() {
    this.screen = SCREEN_MENU;
    this.sceneIndex = 0;
    this.score = 0;
    this.best = 0;
    this.unlocked = 0;
    this.resetScene(0);
    this.toast = '';
    this.toastUntil = 0;
    this.now = 0;
    this.particles = [];
    this.ripples = [];
    this.shake = 0;
    this.lastFoundLabel = '';
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get remaining() { return this.scene.differences.length - this.found.size; }
  get foundCount() { return this.found.size; }

  resetScene(index) {
    this.sceneIndex = index;
    this.found = new Set();
    this.timeLeft = this.scene.seconds;
    this.hintsLeft = HINTS_PER_SCENE;
    this.hintId = null;
    this.hintUntil = 0;
    this.streak = 0;
    this.misses = 0;
    this.hintsUsed = 0;
    this.elapsed = 0;
  }

  startCampaign(fromScene = 0) {
    this.score = 0;
    this.resetScene(fromScene);
    this.screen = SCREEN_PLAY;
    this.say(`${this.scene.short} — find ${this.scene.differences.length} differences`);
  }

  say(text, seconds = 2.6) {
    this.toast = text;
    this.toastUntil = this.now + seconds;
  }

  /** Mark a panel-local point. Returns 'found' | 'already' | 'miss' | 'idle'. */
  mark(x, y) {
    if (this.screen !== SCREEN_PLAY) return 'idle';
    let nearest = null;
    let nearestDist = Infinity;
    for (const diff of this.scene.differences) {
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist < nearestDist) { nearestDist = dist; nearest = diff; }
    }
    if (nearest && nearestDist <= nearest.r + CLICK_SLACK) {
      if (this.found.has(nearest.id)) {
        this.say('Already marked — keep hunting');
        return 'already';
      }
      this.found.add(nearest.id);
      this.streak += 1;
      const gained = SCORE.find + (this.streak - 1) * SCORE.streakStep;
      this.score += gained;
      this.lastFoundLabel = nearest.label;
      if (this.hintId === nearest.id) this.hintId = null;
      this.burst(nearest.x, nearest.y);
      if (this.remaining === 0) {
        const bonus = Math.ceil(this.timeLeft) * SCORE.timeBonusPerSecond + SCORE.sceneClear;
        this.score += bonus;
        this.unlocked = Math.max(this.unlocked, Math.min(SCENES.length - 1, this.sceneIndex + 1));
        this.screen = this.sceneIndex === SCENES.length - 1 ? SCREEN_WIN : SCREEN_CLEAR;
        this.best = Math.max(this.best, this.score);
        this.say(`Scene clear! Time bonus +${bonus}`);
      } else {
        this.say(`Found: ${nearest.label}  (+${gained})`);
      }
      return 'found';
    }
    this.misses += 1;
    this.streak = 0;
    this.timeLeft = Math.max(0, this.timeLeft - WRONG_TIME_PENALTY);
    this.shake = 0.35;
    this.ripples.push({ x, y, born: this.now });
    this.say(`Not there — minus ${WRONG_TIME_PENALTY} seconds`);
    if (this.timeLeft <= 0) this.timeUp();
    return 'miss';
  }

  /** Spend a hint: ring one unfound difference for a moment. */
  hint() {
    if (this.screen !== SCREEN_PLAY) return false;
    if (this.hintsLeft <= 0) { this.say('No hints left in this scene'); return false; }
    const unfound = this.scene.differences.filter((d) => !this.found.has(d.id));
    if (!unfound.length) return false;
    // Hint the one the player has had longest to notice: the first unfound in
    // list order, so hints feel earned rather than random.
    this.hintId = unfound[0].id;
    this.hintUntil = this.now + HINT_SECONDS;
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - HINT_COST);
    this.say(`Hint spent (−${HINT_COST}) — watch the ring`);
    return true;
  }

  nextScene() {
    if (this.sceneIndex >= SCENES.length - 1) return;
    this.resetScene(this.sceneIndex + 1);
    this.screen = SCREEN_PLAY;
    this.say(`${this.scene.short} — find ${this.scene.differences.length} differences`);
  }

  retryScene() {
    this.resetScene(this.sceneIndex);
    this.screen = SCREEN_PLAY;
    this.say(`${this.scene.short} — once more, eyes open`);
  }

  toMenu() {
    this.screen = SCREEN_MENU;
  }

  timeUp() {
    this.screen = SCREEN_OVER;
    this.best = Math.max(this.best, this.score);
    this.say(`Time! ${this.remaining} still hiding in the ${this.scene.short}`);
  }

  burst(x, y) {
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const speed = 46 + (i % 5) * 17;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - 34,
        born: this.now,
        life: 0.75,
        size: 2.4 + (i % 3),
      });
    }
  }

  /** Advance the clock and the little animations. `dt` is in seconds. */
  step(dt) {
    this.now += dt;
    if (this.screen === SCREEN_PLAY) {
      this.elapsed += dt;
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.timeUp();
      }
    }
    if (this.hintId && this.now > this.hintUntil) this.hintId = null;
    this.shake = Math.max(0, this.shake - dt);
    this.particles = this.particles.filter((p) => this.now - p.born < p.life);
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 190 * dt;
    }
    this.ripples = this.ripples.filter((r) => this.now - r.born < 0.55);
  }

  /** One to three stars for a cleared scene: clean hunts earn all three. */
  stars() {
    if (this.misses === 0 && this.hintsUsed === 0) return 3;
    if (this.misses <= 3 && this.hintsUsed <= 1) return 2;
    return 1;
  }
}
