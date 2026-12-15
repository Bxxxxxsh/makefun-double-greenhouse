// The Double Greenhouse — every tuning number, colour and layout box in one place.
// The playfield is a fixed 1280x720 logical stage; the renderer scales it to the
// window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The two picture panels, in stage coordinates. Each scene is painted into a
 *  PANEL.width x PANEL.height local space, once as drawn and once altered. */
export const PANEL = { width: 576, height: 498, y: 112, leftX: 34, rightX: 670 };

export const HEADER_H = 96;
export const FOOTER_Y = 626;

/** Click tolerance: a mark counts when it lands within a difference's own radius
 *  plus this slack, so fair clicks on the edge of an object still register. */
export const CLICK_SLACK = 10;

/** Wrong marks cost time and break the streak; hints cost points, not time. */
export const WRONG_TIME_PENALTY = 5;
export const HINT_COST = 150;
export const HINTS_PER_SCENE = 3;
export const HINT_SECONDS = 1.6;

export const SCORE = {
  find: 300,
  streakStep: 60, // each consecutive find without a miss adds this much more
  timeBonusPerSecond: 8,
  sceneClear: 500,
};

export const PALETTE = {
  ink: '#22301f',
  deepGreen: '#1d3320',
  moss: '#2e5233',
  leaf: '#4d7c4f',
  sage: '#9db98a',
  cream: '#f6ecd7',
  paper: '#fbf4e2',
  terracotta: '#c96f4a',
  clay: '#a85438',
  gold: '#e8b13c',
  goldBright: '#ffd968',
  berry: '#b84a6e',
  sky: '#bfe0e8',
  muted: '#7d8b74',
  danger: '#d84f3d',
};

export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
export const FONT_UI = '"Segoe UI", system-ui, -apple-system, sans-serif';

/** localStorage keys: best score and the furthest scene unlocked. */
export const BEST_KEY = 'double-greenhouse.best';
export const UNLOCK_KEY = 'double-greenhouse.unlocked';
