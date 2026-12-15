// Mouse and keyboard for The Double Greenhouse. Clicks land on either picture
// (both panels mark the same difference), buttons are read back from the
// renderer's registry, and a keyboard crosshair mirrors the mouse for players
// who hunt with arrows and Enter.

import { FIELD, PANEL } from './config.js';
import { buttons } from './render.js';

/** Convert a pointer event to stage coordinates, honouring the canvas scale. */
export function toStage(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * FIELD.width,
    y: ((event.clientY - rect.top) / rect.height) * FIELD.height,
  };
}

/** Panel-local coordinates when a stage point is inside either picture. */
export function panelPoint(point) {
  if (point.y < PANEL.y || point.y > PANEL.y + PANEL.height) return null;
  if (point.x >= PANEL.leftX && point.x <= PANEL.leftX + PANEL.width) {
    return { x: point.x - PANEL.leftX, y: point.y - PANEL.y, panel: 'left' };
  }
  if (point.x >= PANEL.rightX && point.x <= PANEL.rightX + PANEL.width) {
    return { x: point.x - PANEL.rightX, y: point.y - PANEL.y, panel: 'right' };
  }
  return null;
}

export function buttonAt(point) {
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h) return b.id;
  }
  return null;
}

/** The arrows-and-Enter crosshair, drawn by the renderer each frame. */
export class KeyboardCursor {
  constructor() {
    this.x = PANEL.leftX + PANEL.width / 2;
    this.y = PANEL.y + PANEL.height / 2;
    this.active = false;
    this.keys = new Set();
  }

  keyDown(code) {
    if (code.startsWith('Arrow')) this.active = true;
    this.keys.add(code);
  }

  keyUp(code) { this.keys.delete(code); }

  /** Glide with held arrows; Shift slows the crosshair for fine work. */
  step(dt) {
    if (!this.active) return;
    const speed = (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) ? 130 : 430;
    if (this.keys.has('ArrowLeft')) this.x -= speed * dt;
    if (this.keys.has('ArrowRight')) this.x += speed * dt;
    if (this.keys.has('ArrowUp')) this.y -= speed * dt;
    if (this.keys.has('ArrowDown')) this.y += speed * dt;
    this.x = Math.max(8, Math.min(FIELD.width - 8, this.x));
    this.y = Math.max(8, Math.min(FIELD.height - 8, this.y));
  }
}
