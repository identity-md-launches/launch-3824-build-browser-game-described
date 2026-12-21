// The park keeper. Runs straight at the goose, corners badly, stops to swing.
// His net grows with every tax bracket, to keep up with the goose.
import * as THREE from 'three';
import type { Post } from './park';
import { ball, box, cone, ease, join, PAINTED, part, pill, solid, tube, turnTo } from './shapes';
import { COLOR, HALF, KEEPER } from './tuning';

type Mood = 'wait' | 'chase' | 'windup' | 'swing' | 'recover' | 'gloat';
export type KeeperEvent = 'spotted' | 'windup' | 'strike' | null;

export interface Quarry { x: number; z: number; vx: number; vz: number }

export interface Keeper {
  group: THREE.Group;
  readonly x: number;
  readonly z: number;
  readonly speed: number;
  readonly mood: Mood;
  reset(x: number, z: number): void;
  /** True if a net swung now would land on the goose. */
  reaches(x: number, z: number): boolean;
  /** The goose is in the net. */
  gloat(): void;
  /** Time is up: hands on knees, out of breath. */
  giveUp(): void;
  /** How big the net is: 1 at the start of a round. Reach grows with it. */
  setNet(scale: number): void;
  /** The goose's top speed in this bracket: the keeper's pace is a share of it, so he keeps up as it grows. */
  setPace(gooseTop: number): void;
  update(dt: number, clock: number, goose: Quarry, heat: number, posts: Post[], wading: boolean): KeeperEvent;
}

/** The hoop and the mesh of the net, open side down, its rim at y = 0. */
export function netShape(radius: number, depth: number): { hoop: THREE.Mesh; mesh: THREE.Mesh } {
  const hoop = new THREE.Mesh(join([part(new THREE.TorusGeometry(radius, 0.05, 6, 22), COLOR.brass, [0, 0, 0], [Math.PI / 2, 0, 0])]), PAINTED);
  hoop.castShadow = true;
  const weave = new THREE.SphereGeometry(radius, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, depth / radius, 1);
  const mesh = new THREE.Mesh(weave, new THREE.MeshBasicMaterial({ color: COLOR.net, wireframe: true, transparent: true, opacity: 0.85 }));
  return { hoop, mesh };
}

export function buildKeeper(scene: THREE.Scene): Keeper {
  const group = new THREE.Group();
  group.name = 'keeper';
  const body = new THREE.Group();
  group.add(body);
  const skin = 0xf2b48c;
  body.add(solid([
    part(pill(0.44, 0.62), COLOR.keeper, [0, 1.32, 0], [0, 0, 0], [1.05, 1, 0.95]),
    part(tube(0.475, 0.475, 0.1, 16), COLOR.black, [0, 1.02, 0]),
    part(box(0.16, 0.12, 0.06), COLOR.brass, [0, 1.02, 0.46]),
    part(ball(0.045, 6), COLOR.brass, [0, 1.32, 0.42]),
    part(ball(0.045, 6), COLOR.brass, [0, 1.55, 0.41]),
    part(ball(0.33, 14), skin, [0, 2.2, 0]),
    part(ball(0.09, 8), 0xe58a6a, [0, 2.18, 0.34]),
    part(ball(0.045, 6), COLOR.black, [0.12, 2.28, 0.29]),
    part(ball(0.045, 6), COLOR.black, [-0.12, 2.28, 0.29]),
    part(box(0.17, 0.045, 0.05), 0x5a3218, [0.13, 2.37, 0.3], [0, 0, 0.35]),
    part(box(0.17, 0.045, 0.05), 0x5a3218, [-0.13, 2.37, 0.3], [0, 0, -0.35]),
    // A moustache with rank of its own.
    part(cone(0.09, 0.34, 6), 0x5a3218, [0.16, 2.06, 0.31], [0, 0, -1.85]),
    part(cone(0.09, 0.34, 6), 0x5a3218, [-0.16, 2.06, 0.31], [0, 0, 1.85]),
    part(tube(0.37, 0.33, 0.2, 16), COLOR.keeper, [0, 2.5, 0]),
    part(tube(0.4, 0.4, 0.05, 16), COLOR.black, [0, 2.42, 0]),
    part(box(0.5, 0.04, 0.26), COLOR.black, [0, 2.42, 0.36], [0.2, 0, 0]),
    part(ball(0.06, 6), COLOR.brass, [0, 2.52, 0.36]),
  ]));
  const legShape = (side: number): THREE.Mesh => {
    const leg = solid([
      part(tube(0.17, 0.15, 0.62, 9), 0x2a2f3a, [0, -0.32, 0]),
      part(box(0.27, 0.26, 0.46), 0x3d8a4a, [0, -0.7, 0.08]),
    ]);
    leg.position.set(side * 0.22, 0.86, 0);
    group.add(leg);
    return leg;
  };
  const legs = [legShape(1), legShape(-1)];

  // Both arms hold the pole, so they swing as one piece from the shoulders.
  const swing = new THREE.Group();
  swing.position.set(0, 1.72, 0.1);
  body.add(swing);
  swing.add(solid([
    part(pill(0.12, 0.5), COLOR.keeper, [0.34, -0.02, 0.32], [Math.PI / 2, 0, -0.5]),
    part(pill(0.12, 0.5), COLOR.keeper, [-0.34, -0.02, 0.32], [Math.PI / 2, 0, 0.5]),
    part(ball(0.14, 8), skin, [0.14, 0, 0.68]),
    part(ball(0.14, 8), skin, [-0.14, 0, 0.62]),
    part(tube(0.045, 0.045, 1.9, 7), 0xa8683a, [0, 0, 1.2], [Math.PI / 2, 0, 0]),
  ]));
  const net = netShape(0.62, 0.8);
  const bag = new THREE.Group();
  bag.position.set(0, 0, 2.7);
  bag.add(net.hoop, net.mesh);
  swing.add(bag);

  // Where the net will come down, on the grass, for as long as there is time to leave.
  const warning = new THREE.Mesh(new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: COLOR.danger, transparent: true, opacity: 0, depthWrite: false }));
  warning.position.y = 0.09;
  scene.add(group, warning);

  let x = 0;
  let z = 0;
  let vx = 0;
  let vz = 0;
  let facing = 0;
  let mood: Mood = 'wait';
  let timer: number = KEEPER.wait;
  let stride = 0;
  let raise = -0.9;
  let netScale = 1;
  let netShown = 1;
  let gooseTop = 7.2;

  const reaches = (gx: number, gz: number): boolean => {
    const dx = gx - x;
    const dz = gz - z;
    const d = Math.hypot(dx, dz);
    return d < KEEPER.hitWithin * netScale && (d < 0.9 * netScale || (dx * Math.sin(facing) + dz * Math.cos(facing)) / d > 0.35);
  };

  return {
    group,
    get x() { return x; },
    get z() { return z; },
    get speed() { return Math.hypot(vx, vz); },
    get mood() { return mood; },
    reaches,
    gloat() { mood = 'gloat'; vx = 0; vz = 0; },
    giveUp() { mood = 'recover'; timer = Infinity; },
    setNet(scale) { netScale = scale; },
    setPace(top) { gooseTop = top; },
    reset(toX, toZ) {
      netScale = 1;
      netShown = 1;
      x = toX;
      z = toZ;
      vx = 0;
      vz = 0;
      mood = 'wait';
      timer = KEEPER.wait;
      raise = -0.9;
      facing = Math.atan2(-toX, -toZ);
    },
    update(dt, clock, goose, heat, posts, wading) {
      let event: KeeperEvent = null;
      timer -= dt;
      const dx = goose.x - x;
      const dz = goose.z - z;
      const gap = Math.hypot(dx, dz) || 1;
      let wantX = 0;
      let wantZ = 0;
      if (mood === 'wait' && timer <= 0) { mood = 'chase'; event = 'spotted'; }
      if (mood === 'chase' || mood === 'windup') {
        // He runs at where the goose will be by the time he gets there, so a
        // goose that goes round in circles gets cut off.
        const lead = Math.min(KEEPER.lead, gap / Math.max(1, gooseTop * KEEPER.fast));
        let toX = dx + goose.vx * lead;
        let toZ = dz + goose.vz * lead;
        const length = Math.hypot(toX, toZ) || 1;
        toX /= length;
        toZ /= length;
        for (const post of posts) {
          const px = post.x - x;
          const pz = post.z - z;
          const d = Math.hypot(px, pz) || 1;
          const room = d - post.r - KEEPER.radius;
          if (room > 1.1 || d > gap || (px * toX + pz * toZ) / d < 0.2) continue;
          const side = px * toZ - pz * toX > 0 ? 1 : -1;
          const push = (1 - Math.max(0, room) / 1.1) * 1.3 * side;
          const alongX = -pz / d;
          const alongZ = px / d;
          toX += alongX * push;
          toZ += alongZ * push;
        }
        const turned = Math.hypot(toX, toZ) || 1;
        const pace = gooseTop * (KEEPER.slow + (KEEPER.fast - KEEPER.slow) * heat) * (wading ? KEEPER.wade : 1) * (mood === 'windup' ? KEEPER.windupPace : 1);
        wantX = (toX / turned) * pace;
        wantZ = (toZ / turned) * pace;
        facing = turnTo(facing, Math.atan2(dx, dz), mood === 'windup' ? 3 : 8, dt);
      }
      if (mood === 'chase' && gap < KEEPER.swingAt * netScale) { mood = 'windup'; timer = KEEPER.windup; event = 'windup'; }
      else if (mood === 'windup' && timer <= 0) { mood = 'swing'; timer = KEEPER.swing; event = 'strike'; }
      else if (mood === 'swing' && timer <= 0) { mood = 'recover'; timer = KEEPER.recover; }
      else if (mood === 'recover' && timer <= 0) { mood = 'chase'; }

      const grip = 1 - Math.exp(-dt * (mood === 'chase' ? KEEPER.grip : 8));
      vx += (wantX - vx) * grip;
      vz += (wantZ - vz) * grip;
      x += vx * dt;
      z += vz * dt;
      for (const post of posts) {
        const px = x - post.x;
        const pz = z - post.z;
        const d = Math.hypot(px, pz) || 0.001;
        const least = post.r + KEEPER.radius;
        if (d < least) { x = post.x + (px / d) * least; z = post.z + (pz / d) * least; }
      }
      x = Math.max(-HALF, Math.min(HALF, x));
      z = Math.max(-HALF, Math.min(HALF, z));

      const speed = Math.hypot(vx, vz);
      const run = Math.min(1, speed / 5);
      stride += dt * (3 + speed * 2.1);
      const step = Math.sin(stride) * run;
      group.position.set(x, wading ? -0.42 : 0, z);
      group.rotation.y = facing;
      legs[0].rotation.x = step * 1.05;
      legs[1].rotation.x = -step * 1.05;
      body.position.y = Math.abs(step) * 0.12;
      body.rotation.z = step * 0.1;
      body.rotation.x = run * 0.16 + (mood === 'recover' ? 0.4 : 0) + (mood === 'windup' ? -0.22 : 0);
      const pose = mood === 'windup' ? -1.9 : mood === 'swing' || mood === 'recover' ? 0.5 : mood === 'gloat' ? -1.35 + Math.sin(clock * 9) * 0.25 : -0.75 + step * 0.12;
      raise = ease(raise, pose, mood === 'swing' ? 26 : 13, dt);
      swing.rotation.x = raise;
      if (mood === 'gloat') body.position.y = Math.abs(Math.sin(clock * 9)) * 0.16;

      // The net swells to its new size with a wobble.
      netShown = ease(netShown, netScale, 6, dt);
      bag.scale.setScalar(netShown + Math.sin(clock * 18) * Math.max(0, netScale - netShown) * 2);
      bag.position.z = 2.7 + (netShown - 1) * 0.9;

      const ready = mood === 'windup' ? 1 - Math.max(0, timer) / KEEPER.windup : 0;
      warning.visible = mood === 'windup' || mood === 'swing';
      warning.position.x = x + Math.sin(facing) * 1.5 * netScale;
      warning.position.z = z + Math.cos(facing) * 1.5 * netScale;
      warning.scale.setScalar((0.7 + ready * 0.6) * netScale);
      warning.material.opacity = 0.3 + ready * 0.4;
      return event;
    },
  };
}
