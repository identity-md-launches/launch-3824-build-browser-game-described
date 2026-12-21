// The tax itself. Every sandwich is one instance: in the air, on the grass, or
// on the pile the goose carries, which sways behind its turns. Sandwiches grow
// with the tax bracket, and the pile becomes a tower.
import * as THREE from 'three';
import { ball, join, PAINTED, part, tube } from './shapes';
import { COLOR, SANDWICH_LIFE } from './tuning';

const MOST = 320;
/** How much of the pile is drawn; the rest is only counted. */
const PILE = 110;
/** Above this layer the lean grows slowly, so a tower bends and does not fold. */
const BEND_TOP = 20;
const LAYER = 0.17;

interface Loose { x: number; y: number; z: number; vx: number; vy: number; vz: number; spin: number; turn: number; age: number; down: boolean }
interface Carried { fromX: number; fromY: number; fromZ: number; at: number; turn: number }

/** A cut triangle with its filling showing. */
export function sandwichGeometry(): THREE.BufferGeometry {
  return join([
    part(tube(0.4, 0.4, 0.07, 3), COLOR.bread, [0, 0.085, 0]),
    part(tube(0.43, 0.43, 0.025, 3), COLOR.lettuce, [0, 0.04, 0]),
    part(tube(0.41, 0.41, 0.03, 3), COLOR.ham, [0, 0.01, 0]),
    part(tube(0.42, 0.42, 0.025, 3), COLOR.cheese, [0, -0.02, 0]),
    part(tube(0.4, 0.4, 0.07, 3), COLOR.crust, [0, -0.07, 0]),
    part(ball(0.05, 6), COLOR.tie, [0, 0.14, 0]),
  ]);
}

export class Sandwiches {
  readonly mesh: THREE.InstancedMesh;
  private loose: Loose[] = [];
  private pile: Carried[] = [];
  private leanX = 0;
  private leanZ = 0;
  private lastX = 0;
  private lastZ = 0;
  private readonly place = new THREE.Object3D();
  private readonly base = new THREE.Vector3();

  constructor(shape: THREE.BufferGeometry) {
    this.mesh = new THREE.InstancedMesh(shape, PAINTED, MOST);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }

  get carried(): number { return this.pile.length; }
  get lying(): number { return this.loose.length; }

  clear(): void {
    this.loose = [];
    this.pile = [];
    this.leanX = 0;
    this.leanZ = 0;
  }

  /** Throws one up from a place, out in a direction. */
  toss(x: number, y: number, z: number, angle: number, speed: number): void {
    if (this.loose.length + this.pile.length >= MOST) return;
    this.loose.push({ x, y, z, vx: Math.sin(angle) * speed, vy: 6 + Math.random() * 1.6, vz: Math.cos(angle) * speed, spin: 5 + Math.random() * 7, turn: Math.random() * 6, age: 0, down: false });
  }

  /** Knocks some off the top of the pile. Returns how many fell. */
  spill(count: number, x: number, z: number): number {
    const fell = Math.min(count, this.pile.length);
    this.pile.length -= fell;
    for (let i = 0; i < fell; i += 1) this.toss(x, 1.8, z, Math.random() * Math.PI * 2, 2.6 + Math.random());
    return fell;
  }

  /** Picks up what a goose at x, z can reach from there. Returns how many. */
  gather(x: number, z: number, reach: number): number {
    let got = 0;
    this.loose = this.loose.filter((s) => {
      const near = s.age > 0.3 && s.y < 1.6 + reach * 0.4 && Math.hypot(s.x - x, s.z - z) < reach;
      if (near) {
        got += 1;
        this.pile.push({ fromX: s.x, fromY: s.y, fromZ: s.z, at: 0, turn: Math.random() * 6 });
      }
      return !near;
    });
    return got;
  }

  /** The sandwich on the grass nearest to a place, if there is one. */
  nearest(x: number, z: number): { x: number; z: number } | null {
    let best: Loose | null = null;
    let least = Infinity;
    for (const s of this.loose) {
      const d = Math.hypot(s.x - x, s.z - z);
      if (d < least) { least = d; best = s; }
    }
    return best;
  }

  /** `size` is how big a sandwich is in this bracket, 1 at the start. */
  update(dt: number, back: THREE.Object3D, limit: number, size: number): void {
    for (const s of this.loose) {
      s.age += dt;
      if (s.down) continue;
      s.vy -= 19 * dt;
      s.x = Math.max(-limit, Math.min(limit, s.x + s.vx * dt));
      s.y += s.vy * dt;
      s.z = Math.max(-limit, Math.min(limit, s.z + s.vz * dt));
      s.turn += s.spin * dt;
      if (s.y < 0.2 && s.vy < 0) {
        s.y = 0.2;
        s.vx *= 0.4;
        s.vz *= 0.4;
        s.vy = s.vy < -3 ? -s.vy * 0.32 : 0;
        s.down = s.vy === 0;
      }
    }
    this.loose = this.loose.filter((s) => s.age < SANDWICH_LIFE);

    back.getWorldPosition(this.base);
    // The pile leans away from where the goose is going, and wobbles back.
    const goX = dt > 0 ? (this.base.x - this.lastX) / dt : 0;
    const goZ = dt > 0 ? (this.base.z - this.lastZ) / dt : 0;
    this.lastX = this.base.x;
    this.lastZ = this.base.z;
    const follow = 1 - Math.exp(-dt * 5);
    this.leanX += (Math.max(-9, Math.min(9, goX)) * -0.006 - this.leanX) * follow;
    this.leanZ += (Math.max(-9, Math.min(9, goZ)) * -0.006 - this.leanZ) * follow;

    let n = 0;
    const put = this.place;
    for (const s of this.loose) {
      // It blinks before it is gone.
      if (s.age > SANDWICH_LIFE - 1.8 && Math.floor(s.age * 7) % 2 === 0) continue;
      put.position.set(s.x, s.y + (s.down ? 0.12 + Math.sin(s.age * 5) * 0.07 : 0), s.z);
      put.rotation.set(s.down ? 0.35 : s.turn, s.down ? s.age * 2.2 : s.turn * 0.7, 0);
      put.scale.setScalar(1.15 * size);
      put.updateMatrix();
      this.mesh.setMatrixAt(n, put.matrix);
      n += 1;
    }
    this.pile.forEach((s, i) => {
      s.at = Math.min(1, s.at + dt * 4.5);
      if (i >= PILE || n >= MOST) return;
      const bend = i <= BEND_TOP ? i * i * 0.35 : BEND_TOP * BEND_TOP * 0.35 + (i - BEND_TOP) * 4;
      const x = this.base.x + this.leanX * bend + Math.sin(i * 2.1) * 0.04;
      const y = this.base.y + i * LAYER * size;
      const z = this.base.z + this.leanZ * bend + Math.cos(i * 1.7) * 0.04;
      const t = s.at;
      put.position.set(s.fromX + (x - s.fromX) * t, s.fromY + (y - s.fromY) * t + Math.sin(t * Math.PI) * 1.1, s.fromZ + (z - s.fromZ) * t);
      put.rotation.set(this.leanZ * i * 0.5, s.turn + (1 - t) * 8, -this.leanX * i * 0.5);
      put.scale.setScalar(size * (1 + Math.sin(t * Math.PI) * 0.5));
      put.updateMatrix();
      this.mesh.setMatrixAt(n, put.matrix);
      n += 1;
    });
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
