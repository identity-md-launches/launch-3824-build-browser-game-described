// The taxman: a goose in a bowler hat and a red tie.
import * as THREE from 'three';
import { ball, box, cone, ease, FEATHERED, part, solid, tube } from './shapes';
import { COLOR } from './tuning';

export interface GoosePose {
  /** 0 to 1, how fast it is going. */
  pace: number;
  swimming: boolean;
  /** Legs in the air: netted. */
  caught: boolean;
}

export interface Goose {
  group: THREE.Group;
  /** Where the pile of sandwiches stands, in the goose's own space. */
  back: THREE.Object3D;
  /** The end of the beak, where a honk comes out. */
  beak: THREE.Object3D;
  honk(): void;
  /** A sandwich went on the pile: a squash and a stretch. */
  gulp(): void;
  update(dt: number, pose: GoosePose): void;
}

const NECK = 0.78;
/** The size it starts a round at; the round grows it from there. */
const GOOSE_SCALE = 1.25;

export function buildGoose(): Goose {
  const group = new THREE.Group();
  group.name = 'goose';
  group.scale.setScalar(GOOSE_SCALE);
  const sway = new THREE.Group();
  group.add(sway);

  sway.add(solid([
    part(ball(0.5, 18), COLOR.white, [0, 0.68, 0], [-0.12, 0, 0], [0.86, 0.78, 1.22]),
    part(cone(0.24, 0.5, 8), COLOR.white, [0, 0.86, -0.72], [-1.95, 0, 0], [1.2, 1, 0.6]),
    part(ball(0.3, 12), COLOR.white, [0, 0.78, 0.4]),
  ], FEATHERED));

  const wingShape = (side: number): THREE.Mesh => {
    const wing = solid([
      part(ball(0.4, 12), 0xe9e4d8, [side * 0.05, -0.14, -0.12], [0.25, 0, 0], [0.24, 0.62, 1.15]),
      part(cone(0.14, 0.4, 6), 0xcfc8b8, [side * 0.05, -0.12, -0.6], [-1.7, 0, 0], [0.6, 1, 1]),
    ], FEATHERED);
    wing.position.set(side * 0.42, 0.86, 0.02);
    sway.add(wing);
    return wing;
  };
  const wings = [wingShape(1), wingShape(-1)];

  // The neck stretches when it honks, so it is a mesh of its own, standing on its base.
  const neck = new THREE.Group();
  neck.position.set(0, 0.86, 0.44);
  neck.rotation.x = 0.16;
  sway.add(neck);
  const throat = solid([
    part(tube(0.12, 0.2, NECK, 12), COLOR.white, [0, NECK / 2, 0]),
    part(box(0.13, 0.1, 0.07), COLOR.tie, [0, 0.4, 0.17]),
    part(cone(0.1, 0.42, 4), COLOR.tie, [0, 0.16, 0.24], [Math.PI - 0.1, 0.78, 0]),
    part(new THREE.TorusGeometry(0.165, 0.03, 6, 16), COLOR.tie, [0, 0.42, 0], [Math.PI / 2, 0, 0]),
  ], FEATHERED);
  neck.add(throat);

  const head = new THREE.Group();
  head.position.y = NECK;
  neck.add(head);
  head.add(solid([
    part(ball(0.2, 14), COLOR.white, [0, 0.08, 0.03], [0, 0, 0], [0.95, 0.95, 1.15]),
    part(ball(0.045, 8), COLOR.black, [0.155, 0.12, 0.13]),
    part(ball(0.045, 8), COLOR.black, [-0.155, 0.12, 0.13]),
    // The brows: it is not here to be liked.
    part(box(0.035, 0.035, 0.17), COLOR.black, [0.165, 0.185, 0.13], [0.45, 0, 0]),
    part(box(0.035, 0.035, 0.17), COLOR.black, [-0.165, 0.185, 0.13], [0.45, 0, 0]),
    part(tube(0.29, 0.29, 0.035, 18), COLOR.black, [0, 0.24, -0.01], [-0.08, 0, 0]),
    part(ball(0.19, 14), COLOR.black, [0, 0.27, -0.02], [0, 0, 0], [1, 1.05, 1]),
    part(tube(0.196, 0.196, 0.05, 16), COLOR.tie, [0, 0.285, -0.015], [-0.08, 0, 0]),
  ], FEATHERED));
  const upper = solid([part(cone(0.1, 0.36, 8), COLOR.beak, [0, 0, 0.18], [Math.PI / 2, 0, 0], [1.15, 1, 0.55])], FEATHERED);
  upper.position.set(0, 0.07, 0.2);
  head.add(upper);
  const lower = solid([part(cone(0.085, 0.3, 8), 0xe06a10, [0, 0, 0.15], [Math.PI / 2, 0, 0], [1.15, 1, 0.4])], FEATHERED);
  lower.position.set(0, 0.03, 0.19);
  head.add(lower);
  const beak = new THREE.Object3D();
  beak.position.set(0, 0.07, 0.55);
  head.add(beak);

  const legShape = (side: number): THREE.Mesh => {
    const leg = solid([
      part(tube(0.045, 0.045, 0.36, 7), COLOR.beak, [0, -0.17, 0]),
      part(tube(0.2, 0.2, 0.05, 3), COLOR.beak, [0, -0.35, 0.1], [0, Math.PI, 0]),
    ], FEATHERED);
    leg.position.set(side * 0.2, 0.38, 0);
    sway.add(leg);
    return leg;
  };
  const legs = [legShape(1), legShape(-1)];

  const back = new THREE.Object3D();
  back.position.set(0, 1.07, -0.12);
  sway.add(back);

  let clock = 0;
  let stride = 0;
  let loud = 0;
  let depth = 0;
  let gulp = 0;
  return {
    group,
    back,
    beak,
    honk() { loud = 1; },
    gulp() { gulp = 1; },
    update(dt, pose) {
      clock += dt;
      stride += dt * (5 + pose.pace * 13) * (pose.pace > 0.05 ? 1 : 0);
      loud = Math.max(0, loud - dt * 3);
      gulp = Math.max(0, gulp - dt * 5);
      const squash = Math.sin(gulp * Math.PI);
      sway.scale.set(1 + squash * 0.14, 1 - squash * 0.12, 1 + squash * 0.14);
      const shout = loud > 0 ? Math.sin(Math.min(1, loud * 1.6) * Math.PI * 0.5) : 0;
      const step = Math.sin(stride);
      const kick = pose.caught ? Math.sin(clock * 24) : 0;
      depth = ease(depth, pose.swimming ? -0.34 : 0, 10, dt);
      sway.position.y = depth + Math.abs(step) * 0.07 * pose.pace + (pose.swimming ? Math.sin(clock * 5) * 0.03 : 0);
      sway.rotation.z = step * 0.17 * pose.pace + kick * 0.12;
      sway.rotation.x = pose.pace * 0.08 - shout * 0.16;
      legs[0].rotation.x = step * 0.85 * pose.pace + kick;
      legs[1].rotation.x = -step * 0.85 * pose.pace - kick;
      const flap = shout * 1.25 + (pose.caught ? 0.7 + kick * 0.4 : 0);
      wings[0].rotation.z = flap + Math.sin(clock * 40) * 0.2 * shout;
      wings[1].rotation.z = -flap - Math.sin(clock * 40) * 0.2 * shout;
      const stretch = 1 + shout * 0.42 + Math.sin(clock * 2.6) * 0.02;
      throat.scale.set(1 - shout * 0.12, stretch, 1 - shout * 0.12);
      head.position.y = NECK * stretch;
      head.scale.setScalar(1 + shout * 0.28);
      neck.rotation.x = 0.16 + shout * 0.42 + Math.sin(stride * 2) * 0.09 * pose.pace;
      head.rotation.x = -neck.rotation.x + 0.05 - shout * 0.12;
      upper.rotation.x = -shout * 0.35;
      lower.rotation.x = 0.04 + shout * 0.75;
    },
  };
}
