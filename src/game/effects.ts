// What a honk does to the air, and the bits that fly: feathers, crumbs, dust.
// Every action and every hit also flashes a light where it happened.
import * as THREE from 'three';

interface Ring { mesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>; age: number; reach: number }
interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; size: number; age: number; life: number; fall: number; spin: number }

export interface Burst { count: number; color: number; speed: number; lift: number; size: number; life: number; fall: number }

export const FEATHERS_FLY: Burst = { count: 22, color: 0xffffff, speed: 4.5, lift: 5, size: 0.2, life: 1.5, fall: 5 };
export const CRUMBS: Burst = { count: 7, color: 0xf0c27a, speed: 2.4, lift: 3, size: 0.1, life: 0.5, fall: 12 };
export const DUST: Burst = { count: 2, color: 0xe6d6ae, speed: 0.7, lift: 1, size: 0.15, life: 0.4, fall: 1 };
export const SPLASH: Burst = { count: 3, color: 0xdff6ff, speed: 1.6, lift: 2.6, size: 0.13, life: 0.45, fall: 9 };
export const CONFETTI: Burst = { count: 26, color: 0xffc04a, speed: 6, lift: 7, size: 0.18, life: 1.4, fall: 7 };
export const LANDING: Burst = { count: 14, color: 0xe6d6ae, speed: 4, lift: 2, size: 0.22, life: 0.6, fall: 4 };

/** The colours a flash can be. */
export const LIGHT = { honk: 0xfff1a8, grab: 0xffc04a, hit: 0xff3b30, hike: 0xffe9c2 };

const RINGS = 12;

export class Effects {
  private rings: Ring[] = [];
  private bits: Bit[] = [];
  private readonly mesh: THREE.InstancedMesh;
  private readonly most: number;
  private nextBit = 0;
  private nextRing = 0;
  private readonly place = new THREE.Object3D();
  private readonly tint = new THREE.Color();
  private readonly light: THREE.PointLight;
  private glare = 0;

  /** `density` is read at each burst: the share of a burst's bits that fly, 0 to 1. */
  constructor(scene: THREE.Scene, most: number, private readonly density: () => number) {
    this.most = most;
    const shape = new THREE.RingGeometry(0.86, 1, 56).rotateX(-Math.PI / 2);
    for (let i = 0; i < RINGS; i += 1) {
      const mesh = new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ color: 0xfff3b8, transparent: true, opacity: 0, depthWrite: false }));
      mesh.visible = false;
      scene.add(mesh);
      this.rings.push({ mesh, age: 1, reach: 1 });
    }
    this.mesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0).scale(1, 0.25, 0.55), new THREE.MeshBasicMaterial({ color: 0xffffff }), most);
    this.mesh.frustumCulled = false;
    for (let i = 0; i < most; i += 1) {
      this.bits.push({ x: 0, y: -9, z: 0, vx: 0, vy: 0, vz: 0, size: 0, age: 1, life: 1, fall: 0, spin: 0 });
      this.mesh.setColorAt(i, this.tint);
    }
    scene.add(this.mesh);
    this.light = new THREE.PointLight(LIGHT.honk, 0, 16, 1.4);
    scene.add(this.light);
  }

  /** A light that blooms at a place and dies away in a fraction of a second. */
  flash(x: number, y: number, z: number, color: number, power: number): void {
    if (power < this.glare * 0.6) return;
    this.glare = power;
    this.light.color.set(color);
    this.light.position.set(x, y, z);
  }

  /** Rings of noise along the grass, out to where a honk is heard. More rings, louder honk. */
  honk(x: number, z: number, reach: number, rings = 3): void {
    for (let i = 0; i < Math.min(rings, RINGS); i += 1) {
      const ring = this.rings[this.nextRing];
      this.nextRing = (this.nextRing + 1) % this.rings.length;
      ring.age = -i * (0.48 / rings);
      ring.reach = reach;
      ring.mesh.position.set(x, 0.12 + i * 0.02, z);
    }
  }

  burst(x: number, y: number, z: number, what: Burst): void {
    this.tint.set(what.color);
    const count = Math.max(1, Math.round(what.count * this.density()));
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const s = what.speed * (0.4 + Math.random() * 0.8);
      const b = this.bits[this.nextBit];
      b.x = x; b.y = y; b.z = z;
      b.vx = Math.sin(a) * s; b.vz = Math.cos(a) * s; b.vy = what.lift * (0.4 + Math.random() * 0.8);
      b.size = what.size * (0.7 + Math.random() * 0.7);
      b.age = 0; b.life = what.life * (0.7 + Math.random() * 0.6); b.fall = what.fall;
      b.spin = (Math.random() - 0.5) * 14;
      this.mesh.setColorAt(this.nextBit, this.tint);
      this.nextBit = (this.nextBit + 1) % this.most;
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  clear(): void {
    this.glare = 0;
    this.light.intensity = 0;
    for (const ring of this.rings) ring.age = 1;
    for (const bit of this.bits) bit.age = bit.life;
  }

  update(dt: number): void {
    this.glare *= Math.exp(-dt * 7);
    this.light.intensity = this.glare;
    for (const ring of this.rings) {
      ring.age = Math.min(1, ring.age + dt * 2.6);
      ring.mesh.visible = ring.age > 0 && ring.age < 1;
      if (!ring.mesh.visible) continue;
      const out = 1 - (1 - ring.age) * (1 - ring.age);
      ring.mesh.scale.setScalar(0.5 + out * (ring.reach - 0.5));
      ring.mesh.material.opacity = (1 - ring.age) * 0.75;
    }
    const drag = Math.exp(-dt * 1.6);
    this.bits.forEach((b, i) => {
      b.age += dt;
      const left = Math.max(0, 1 - b.age / b.life);
      if (left > 0) {
        b.vy -= b.fall * dt;
        b.vx *= drag;
        b.vz *= drag;
        b.x += b.vx * dt;
        b.y = Math.max(0.06, b.y + b.vy * dt);
        b.z += b.vz * dt;
      }
      this.place.position.set(b.x, b.y, b.z);
      this.place.rotation.set(b.age * b.spin, b.age * b.spin * 0.7, i);
      this.place.scale.setScalar(left > 0 ? b.size * Math.min(1, left * 2.5) : 0);
      this.place.updateMatrix();
      this.mesh.setMatrixAt(i, this.place.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
