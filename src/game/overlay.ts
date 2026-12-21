// What is written over the park: shouts, the one hint a new player needs, and
// arrows to what is off the screen. All of it stays inside the part of the view
// the kit leaves free (kit.hud.layout), whichever of its three layouts is up.
import * as THREE from 'three';
import type { Hud, HudLayout } from '../platform/kit/types';
import { DANGER_TEXT, THEME } from './tuning';

export type Tone = 'plain' | 'accent' | 'danger';
export type Size = 'small' | 'medium' | 'large';

/** With no label the pointer carries a sandwich. */
export interface Pointer { x: number; y: number; z: number; tone: Tone; label: string }
/** A line that stays on the grass just below a place for as long as it is given. */
export interface Hint { x: number; z: number; text: string; detail: string }

interface Shout { x: number; y: number; z: number; text: string; tone: Tone; size: Size; age: number; life: number; tilt: number }

const SIZES: Record<Size, number> = { small: 16, medium: 24, large: 44 };
const FILLS: Record<Tone, string> = { plain: THEME.ink, accent: THEME.accent, danger: DANGER_TEXT };
const FACE = 'ui-sans-serif, system-ui, -apple-system, sans-serif';
const MARGIN = 10;

export class Overlay {
  private shouts: Shout[] = [];
  private readonly spot = new THREE.Vector3();
  private readonly ctx: CanvasRenderingContext2D | null;

  constructor(private readonly hud: Hud) {
    this.ctx = hud.canvas.getContext('2d');
  }

  shout(text: string, x: number, y: number, z: number, tone: Tone, size: Size, life = 0.9): void {
    if (this.shouts.length > 14) this.shouts.shift();
    this.shouts.push({ x, y, z, text, tone, size, age: 0, life, tilt: (Math.random() - 0.5) * 0.22 });
  }

  clear(): void {
    this.shouts = [];
    this.wipe();
  }

  wipe(): void {
    this.ctx?.clearRect(0, 0, this.hud.canvas.width, this.hud.canvas.height);
  }

  /** Where a place in the park is on the screen. False when it is behind the camera. */
  private project(camera: THREE.PerspectiveCamera, layout: HudLayout, x: number, y: number, z: number): boolean {
    this.spot.set(x, y, z).project(camera);
    const ahead = this.spot.z < 1;
    this.spot.x = (this.spot.x * 0.5 + 0.5) * layout.width;
    this.spot.y = (0.5 - this.spot.y * 0.5) * layout.height;
    return ahead;
  }

  private write(ctx: CanvasRenderingContext2D, layout: HudLayout, text: string, x: number, y: number, size: number, fill: string, tilt: number): void {
    const { free } = layout;
    ctx.font = `900 ${Math.round(size)}px ${FACE}`;
    const wide = ctx.measureText(text).width;
    const room = free.right - free.left - MARGIN * 2;
    const fit = Math.min(1, room / Math.max(1, wide));
    // Half the box the words take, tilt and outline included.
    const halfW = (wide / 2) * fit + size * 0.3;
    const halfH = size * 0.62 * fit + Math.abs(tilt) * halfW;
    if (free.bottom - free.top < halfH * 2 || room < 40) return;
    const cx = Math.max(free.left + halfW, Math.min(free.right - halfW, x));
    const cy = Math.max(free.top + halfH, Math.min(free.bottom - halfH, y));
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.scale(fit, fit);
    ctx.lineWidth = Math.max(4, size * 0.2);
    ctx.strokeStyle = THEME.surface;
    ctx.strokeText(text, 0, 0);
    ctx.fillStyle = fill;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  private point(ctx: CanvasRenderingContext2D, camera: THREE.PerspectiveCamera, layout: HudLayout, target: Pointer): void {
    const { free } = layout;
    const ahead = this.project(camera, layout, target.x, target.y, target.z);
    const inset = 34;
    const l = free.left + inset;
    const r = free.right - inset;
    const t = free.top + inset;
    const b = free.bottom - inset;
    if (r <= l || b <= t) return;
    if (ahead && this.spot.x > 0 && this.spot.x < layout.width && this.spot.y > 0 && this.spot.y < layout.height) return;
    const midX = (l + r) / 2;
    const midY = (t + b) / 2;
    const dx = (this.spot.x - midX) * (ahead ? 1 : -1);
    const dy = (this.spot.y - midY) * (ahead ? 1 : -1);
    const k = Math.min((r - l) / 2 / Math.max(1, Math.abs(dx)), (b - t) / 2 / Math.max(1, Math.abs(dy)));
    ctx.save();
    ctx.translate(midX + dx * k, midY + dy * k);
    ctx.save();
    ctx.rotate(Math.atan2(dy, dx));
    ctx.beginPath();
    // A drop: round behind, a point toward the thing.
    ctx.arc(0, 0, 17, 0.85, Math.PI * 2 - 0.85);
    ctx.lineTo(27, 0);
    ctx.closePath();
    ctx.fillStyle = FILLS[target.tone];
    ctx.strokeStyle = THEME.surface;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fill();
    ctx.restore();
    ctx.font = `900 ${SIZES.medium}px ${FACE}`;
    ctx.fillStyle = THEME.surface;
    if (target.label) ctx.fillText(target.label, 0, 1);
    else {
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(11, 8);
      ctx.lineTo(-11, 8);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  draw(dt: number, camera: THREE.PerspectiveCamera, pointers: Pointer[], hint: Hint | null, still: boolean): void {
    const ctx = this.ctx;
    if (!ctx) return;
    this.wipe();
    const layout = this.hud.layout();
    const scale = layout.shape === 'wide' ? 1 : 0.82;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    for (const target of pointers) this.point(ctx, camera, layout, target);
    this.shouts = this.shouts.filter((s) => {
      s.age += dt;
      return s.age < s.life;
    });
    for (const s of this.shouts) {
      const t = s.age / s.life;
      if (!this.project(camera, layout, s.x, s.y + t * 1.1, s.z)) continue;
      const pop = still ? 1 : t < 0.14 ? 0.5 + (t / 0.14) * 0.7 : Math.max(1, 1.2 - (t - 0.14) * 1.6);
      ctx.globalAlpha = Math.min(1, (1 - t) * 3.5);
      this.write(ctx, layout, s.text, this.spot.x, this.spot.y, SIZES[s.size] * scale * pop, FILLS[s.tone], still ? 0 : s.tilt);
    }
    ctx.globalAlpha = 1;
    if (hint && this.project(camera, layout, hint.x, 0, hint.z)) {
      const size = SIZES.large * scale * 0.8;
      const x = this.spot.x;
      const y = Math.max(layout.free.top + size, Math.min(layout.free.bottom - size * 1.7, this.spot.y + size * 1.7));
      this.write(ctx, layout, hint.text, x, y, size, THEME.accent, 0);
      if (hint.detail) this.write(ctx, layout, hint.detail, x, y + size * 0.95, SIZES.small * (scale < 1 ? 0.95 : 1), THEME.ink, 0);
    }
  }
}
