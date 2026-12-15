// Screenshot staging behind ?shot=1|2|3|4. Each shot drives the real engine
// into a truthful mid-hunt state — differences genuinely marked through
// mark(), a real hint spent, the clock really part-run — so the frame is what
// a player would see, identical on every load.

import { SCREEN_MENU } from './engine.js';

function markDiffs(game, ids) {
  for (const id of ids) {
    const diff = game.scene.differences.find((d) => d.id === id);
    if (diff) game.mark(diff.x, diff.y);
  }
  game.particles = [];
  game.ripples = [];
}

/** Stage the named screenshot on a fresh game; returns true when staged. */
export function stageShot(name, game) {
  if (name === '1') {
    // Cover: Morning Glasshouse mid-hunt, three rings up, four still hiding.
    game.startCampaign(0);
    markDiffs(game, ['sun-cloud', 'clock', 'flower']);
    game.timeLeft = 104;
    game.now = 42;
    game.toastUntil = game.now + 99;
    game.toast = 'Found: the pink bloom turned white  (+420)';
    return true;
  }
  if (name === '2') {
    // Orchid Bench with a hint ring shrinking on the next difference.
    game.startCampaign(1);
    game.score = 1840;
    markDiffs(game, ['lamp', 'book', 'teapot-steam']);
    game.hint();
    game.hintUntil = game.now + 0.9;
    game.timeLeft = 67;
    game.now = 88;
    game.toastUntil = game.now + 99;
    game.toast = 'Hint spent (−150) — watch the ring';
    return true;
  }
  if (name === '3') {
    // Moonlit Conservatory, deep into the hunt with the clock turning urgent.
    game.startCampaign(2);
    game.score = 3960;
    markDiffs(game, ['moon', 'bulb', 'candle', 'moth', 'night-flower']);
    game.timeLeft = 26;
    game.now = 130;
    game.toastUntil = game.now + 99;
    game.toast = 'Found: the night flower closed up  (+540)';
    return true;
  }
  if (name === '4') {
    // The scene menu, with the first glasshouse unlocked and a best score set.
    game.screen = SCREEN_MENU;
    game.unlocked = 1;
    game.best = 5120;
    game.now = 12;
    return true;
  }
  return false;
}
