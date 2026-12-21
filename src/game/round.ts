// One round: forty-five seconds of collection. This file holds the rules and
// moves everything; what each thing looks like is in the file named after it.
import * as THREE from 'three';
import type { Game, InputState, Kit, RunResult } from '../platform/kit/types';
import { createSound } from './audio';
import { CRUMBS, DUST, Effects, FEATHERS_FLY, SPLASH } from './effects';
import { buildGoose } from './goose';
import { buildKeeper, netShape } from './keeper';
import { Overlay, type Hint, type Pointer } from './overlay';
import { buildPark, type Post } from './park';
import { buildPicnics } from './picnics';
import { Sandwiches, sandwichGeometry } from './sandwiches';
import { ease, turnTo } from './shapes';
import { FEATHERS, GOOSE, HALF, HONK, rankFor, ROUND_SECONDS, SPILL, START } from './tuning';

/** The corners the keeper starts from: always well off, never behind a tree. */
const GATES: Array<[number, number]> = [[-13.5, -4], [14.2, -4.6], [-8, -8.6]];
const STREAK_SECONDS = 1.6;
const CLOSING_SECONDS = 0.75;

const plural = (n: number, word: string): string => `${n} ${word}${n === 1 ? '' : word.endsWith('ch') ? 'es' : 's'}`;

export function createRound(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 220);
  kit.renderer.toneMappingExposure = 1.12;

  const park = buildPark(kit, scene);
  const lunch = sandwichGeometry();
  const picnics = buildPicnics(kit, scene, lunch);
  const sandwiches = new Sandwiches(lunch);
  scene.add(sandwiches.mesh);
  const goose = buildGoose();
  scene.add(goose.group);
  const keeper = buildKeeper(scene);
  const effects = new Effects(scene, kit.quality === 'low' ? 90 : 220);
  const overlay = new Overlay(kit.hud);
  const sound = createSound(kit);
  const posts: Post[] = [...park.posts, ...picnics.posts];

  // The end of a bad day: the net, right over the goose.
  const caughtNet = new THREE.Group();
  const cage = netShape(1.05, 2.5);
  caughtNet.add(cage.hoop, cage.mesh);
  caughtNet.visible = false;
  scene.add(caughtNet);

  // ---- the state of the round ----------------------------------------------
  const at = new THREE.Vector3(START.x, 0, START.z);
  const velocity = new THREE.Vector3();
  const knock = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const mouth = new THREE.Vector3();
  let facing = Math.PI;
  let yaw = 0;
  let pitch = 0.86;
  let far = 12.5;
  let shake = 0;
  /** Which side of the goose the menu looks from. */
  let view = 0;
  /** No hint while a shout has just gone up in the same place. */
  let hush = 0;
  let clock = 0;

  let left = ROUND_SECONDS;
  let score = 0;
  let feathers = FEATHERS;
  let safe = 0;
  let ready = 0;
  let streak = 0;
  let streakLeft = 0;
  let bestStreak = 0;
  let honks = 0;
  let taxed = 0;
  let trail = 0;
  let closing = 0;
  let result: RunResult | null = null;
  let swimming = false;
  let running = false;
  let ended = false;

  const pointers: Pointer[] = [];

  const place = (dt: number, snap: boolean): void => {
    const toX = at.x + velocity.x * 0.16;
    const toZ = at.z + velocity.z * 0.16;
    const k = snap ? 1 : 1 - Math.exp(-dt * 7);
    focus.x += (toX - focus.x) * k;
    focus.z += (toZ - focus.z) * k;
    const flat = Math.cos(pitch) * far;
    camera.position.set(focus.x + Math.sin(yaw) * flat, 0.9 + Math.sin(pitch) * far, focus.z + Math.cos(yaw) * flat);
    if (shake > 0.002) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.exp(-dt * 7);
    }
    camera.lookAt(focus.x, 0.9, focus.z);
  };

  const menuReach = (): number => (camera.aspect > 1 ? 5.6 : 10.5);

  /** The side to take the closing shot from: not from behind the keeper, a tree or the hedge. */
  const clearView = (): number => {
    const reach = menuReach();
    const away = Math.atan2(at.x - keeper.x, at.z - keeper.z);
    let best = away;
    let least = Infinity;
    for (let i = 0; i < 24; i += 1) {
      const a = away + (i / 24) * Math.PI * 2;
      // The shot drifts to one side of `view`, so it is judged from the middle of the drift.
      const dx = Math.sin(a + 0.25);
      const dz = Math.cos(a + 0.25);
      let cost = 1 - Math.cos(a - away);
      cost += Math.max(0, Math.abs(at.x + dx * reach) - HALF, Math.abs(at.z + dz * reach) - HALF);
      for (const tree of park.trees) {
        const along = (tree.x - at.x) * dx + (tree.z - at.z) * dz;
        const off = Math.abs((tree.x - at.x) * dz - (tree.z - at.z) * dx);
        if (along > 0 && along < reach + 2 && off < 2.4) cost += 4;
      }
      if (cost < least) { least = cost; best = a; }
    }
    return best;
  };

  /** The menu's view: close, low, and with the goose clear of the panel. */
  const pose = (dt: number, snap: boolean): void => {
    const wide = camera.aspect > 1;
    const reach = menuReach();
    const drift = kit.reducedMotion ? 0.42 : 0.42 + Math.sin(clock * 0.3) * 0.16;
    const a = view + drift * (ended ? 0.6 : 1);
    const x = at.x + Math.sin(a) * reach;
    const z = at.z + Math.cos(a) * reach;
    const k = snap ? 1 : 1 - Math.exp(-dt * 3.2);
    camera.position.x += (x - camera.position.x) * k;
    camera.position.y += ((wide ? 2.1 : 3.4) - camera.position.y) * k;
    camera.position.z += (z - camera.position.z) * k;
    // Beside the panel when there is width for it, above it when there is not.
    const aside = wide ? -reach * 0.35 : 0;
    camera.lookAt(at.x + Math.cos(a) * aside, wide ? 1.35 : -2, at.z - Math.sin(a) * aside);
  };

  const finish = (won: boolean): void => {
    const rank = rankFor(score);
    const more = rank.next ? ` ${rank.missing} more makes you ${rank.next}.` : ' There is no higher office.';
    const pile = plural(score, 'sandwich');
    result = {
      won,
      title: rank.title,
      reason: (won ? `Time. You collected ${pile} and gave no receipts.` : `The park keeper netted you with ${pile}.`) + more,
      results: [
        { label: 'Picnickers taxed', value: String(taxed) },
        { label: 'Honks', value: String(honks) },
        { label: 'Best grab streak', value: String(bestStreak) },
        { label: 'Feathers left', value: `${feathers} of ${FEATHERS}` },
      ],
    };
    closing = CLOSING_SECONDS;
    view = clearView();
    sound.play(won ? 'win' : 'bagged');
    if (won) {
      goose.honk();
      keeper.giveUp();
      overlay.shout('TAX SEASON OVER!', at.x, 3.4, at.z, 'accent', 'large', 1.2);
    } else {
      keeper.gloat();
      caughtNet.position.set(at.x, 2.6, at.z);
      caughtNet.visible = true;
      overlay.shout('BAGGED!', at.x, 3.4, at.z, 'danger', 'large', 1.2);
    }
  };

  const honk = (): void => {
    ready = HONK.cooldown;
    hush = 0.5;
    honks += 1;
    goose.honk();
    goose.beak.getWorldPosition(mouth);
    effects.honk(at.x, at.z, HONK.range);
    sound.honk();
    overlay.shout('HONK!', mouth.x + Math.cos(yaw) * 2.3, 1.7, mouth.z - Math.sin(yaw) * 2.3, 'plain', 'large', 0.5);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.22);
    const hit = picnics.honk(at.x, at.z, HONK.range, (x, y, z, angle) => sandwiches.toss(x, y, z, angle, 2.2 + Math.random() * 1.1));
    if (hit.people > 0) {
      taxed += hit.people;
      sound.play('scream');
      for (const picnic of hit.picnics) overlay.shout(picnics.cry(), picnic.x, 2.4, picnic.z, 'accent', 'medium', 1.3);
    } else {
      sound.play('empty');
    }
  };

  const netted = (): void => {
    feathers -= 1;
    const dx = at.x - keeper.x;
    const dz = at.z - keeper.z;
    const d = Math.hypot(dx, dz) || 1;
    effects.burst(at.x, 1.2, at.z, FEATHERS_FLY);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.7);
    if (feathers <= 0) { finish(false); return; }
    knock.set((dx / d) * 11, 0, (dz / d) * 11);
    safe = 1.3;
    hush = 1.1;
    streak = 0;
    sound.play('hit');
    score -= sandwiches.spill(Math.min(SPILL, Math.ceil(score / 3)), at.x, at.z);
    overlay.shout(feathers === 1 ? 'LAST FEATHER!' : 'OW! MY FEATHERS!', at.x, 2.8, at.z, 'danger', 'medium', 1.2);
  };

  const steer = (dt: number, input: InputState): void => {
    yaw -= input.look.x;
    pitch = Math.max(0.5, Math.min(1.2, pitch - input.look.y));
    const { x: mx, y: my } = input.move;
    const wantX = (Math.cos(yaw) * mx - Math.sin(yaw) * my) * GOOSE.speed;
    const wantZ = (-Math.sin(yaw) * mx - Math.cos(yaw) * my) * GOOSE.speed;
    const grip = 1 - Math.exp(-dt * GOOSE.grip);
    velocity.x += (wantX - velocity.x) * grip;
    velocity.z += (wantZ - velocity.z) * grip;
    at.x += (velocity.x + knock.x) * dt;
    at.z += (velocity.z + knock.z) * dt;
    knock.multiplyScalar(Math.exp(-dt * 5));
    for (const post of posts) {
      const dx = at.x - post.x;
      const dz = at.z - post.z;
      const d = Math.hypot(dx, dz) || 0.001;
      const least = post.r + GOOSE.radius * 0.8;
      if (d < least) { at.x = post.x + (dx / d) * least; at.z = post.z + (dz / d) * least; }
    }
    const edge = HALF - 0.5;
    at.x = Math.max(-edge, Math.min(edge, at.x));
    at.z = Math.max(-edge, Math.min(edge, at.z));
    if (Math.hypot(mx, my) > 0.08) facing = turnTo(facing, Math.atan2(wantX, wantZ), 14, dt);
  };

  const collect = (dt: number): void => {
    streakLeft -= dt;
    if (streakLeft <= 0) streak = 0;
    const got = sandwiches.gather(at.x, at.z);
    for (let i = 0; i < got; i += 1) {
      score += 1;
      streak += 1;
      streakLeft = STREAK_SECONDS;
      sound.grab(streak);
    }
    if (got === 0) return;
    bestStreak = Math.max(bestStreak, streak);
    effects.burst(at.x, 1.1, at.z, CRUMBS);
    overlay.shout(`+${got}`, at.x + (Math.random() - 0.5), 2.4, at.z, 'plain', 'medium', 0.6);
    const rank = rankFor(score);
    if (rankFor(score - got).title !== rank.title) overlay.shout(`${rank.title.toUpperCase()}!`, at.x, 3.6, at.z, 'accent', 'large', 1.4);
  };

  const honkKey = (input: InputState): string => (input.device === 'touch' ? 'Tap the Honk button' : input.device === 'gamepad' ? 'Right trigger or A' : 'Click or press Space');

  /** One hint at a time, and only until the player has done the thing once. */
  const hintNow = (input: InputState): Hint | null => {
    if (score > 0 || closing > 0 || hush > 0) return null;
    const lying = sandwiches.nearest(at.x, at.z);
    if (lying) return { x: lying.x, z: lying.z, text: 'GRAB IT', detail: '' };
    const target = picnics.nearest(at.x, at.z);
    if (!target) return null;
    const near = target.people.some((p) => Math.hypot(p.x - at.x, p.z - at.z) < HONK.range);
    if (near) return { x: at.x, z: at.z, text: 'HONK!', detail: honkKey(input) };
    return { x: target.x, z: target.z, text: 'LUNCH', detail: input.device === 'touch' ? 'Drag to waddle over' : 'Waddle over here' };
  };

  const readouts = (): void => {
    kit.hud.counter('sandwiches', 'Sandwiches', String(score));
    kit.hud.counter('time', 'Time', String(Math.ceil(Math.max(0, left))));
    kit.hud.meter('feathers', 'Feathers', feathers / FEATHERS);
    kit.hud.objective(honks === 0 ? 'Honk at a picnic' : score === 0 ? 'Grab the sandwiches' : 'Dodge the net');
  };

  /** Everything that moves whether or not a round is being played. */
  const animate = (dt: number): void => {
    clock += dt;
    const pace = Math.min(1, Math.hypot(velocity.x, velocity.z) / GOOSE.speed);
    goose.group.position.set(at.x, 0, at.z);
    goose.group.rotation.y = facing;
    // It blinks while the net cannot hurt it.
    goose.group.visible = !(safe > 0 && !kit.reducedMotion && Math.floor(clock * 15) % 2 === 0);
    goose.update(dt, { pace, swimming, caught: caughtNet.visible });
    goose.group.updateMatrixWorld(true);
    if (caughtNet.visible) {
      caughtNet.position.y = ease(caughtNet.position.y, 0.08, 16, dt);
      caughtNet.rotation.z = Math.sin(clock * 21) * 0.04;
    }
    picnics.update(dt, clock, at.x, at.z);
    sandwiches.update(dt, goose.back, HALF - 0.8);
    effects.update(dt);
    park.update(clock, at.x, at.z);
  };

  const fitView = (): void => {
    const upright = camera.aspect < 0.8;
    camera.fov = upright ? 58 : 50;
    far = upright ? 15 : camera.aspect > 1.9 ? 11.8 : 12.5;
    camera.updateProjectionMatrix();
  };

  const reset = (): void => {
    at.set(START.x, 0, START.z);
    velocity.set(0, 0, 0);
    knock.set(0, 0, 0);
    facing = Math.PI;
    yaw = 0;
    pitch = 0.86;
    shake = 0;
    left = ROUND_SECONDS;
    score = 0;
    feathers = FEATHERS;
    safe = 0;
    ready = 0;
    streak = 0;
    streakLeft = 0;
    bestStreak = 0;
    honks = 0;
    taxed = 0;
    trail = 0;
    view = 0;
    hush = 0;
    closing = 0;
    result = null;
    swimming = false;
    caughtNet.visible = false;
    picnics.reset();
    sandwiches.clear();
    effects.clear();
    overlay.clear();
    const [x, z] = GATES[Math.floor(Math.random() * GATES.length)];
    keeper.reset(x, z);
  };

  reset();
  facing = 0.25;
  // On the title screen he has not noticed yet.
  keeper.reset(-13.5, -4);
  fitView();
  animate(0);
  pose(0, true);

  return {
    scene,
    camera,

    start() {
      reset();
      running = true;
      ended = false;
      fitView();
      place(0, true);
      animate(0);
      readouts();
      sound.play('whistle');
    },

    update(dt, input) {
      if (!running) return;
      const live = closing <= 0;
      if (live) {
        const before = Math.ceil(left);
        left -= dt;
        if (left < 5.5 && Math.ceil(left) !== before && left > 0) sound.play('tick');
        safe = Math.max(0, safe - dt);
        hush = Math.max(0, hush - dt);
        ready = Math.max(0, ready - dt);
        steer(dt, input);
        const wet = park.inPond(at.x, at.z);
        if (wet !== swimming) { swimming = wet; effects.burst(at.x, 0.3, at.z, SPLASH); }
        // Any button honks. There is nothing else for a goose to press.
        if (ready <= 0 && (input.pressed('primary') || input.pressed('jump') || input.pressed('use'))) honk();
        trail -= dt;
        if (trail <= 0 && Math.hypot(velocity.x, velocity.z) > 3) {
          trail = 0.09;
          effects.burst(at.x, 0.12, at.z, swimming ? SPLASH : DUST);
        }
        collect(dt);
      } else {
        velocity.multiplyScalar(Math.exp(-dt * 8));
      }

      const heat = 1 - left / ROUND_SECONDS;
      const event = keeper.update(dt, clock, { x: at.x, z: at.z, vx: velocity.x, vz: velocity.z }, heat, posts, park.inPond(keeper.x, keeper.z));
      if (live) {
        if (event === 'spotted') { sound.play('whistle'); overlay.shout('OI! GOOSE!', keeper.x, 3.4, keeper.z, 'danger', 'medium', 1.2); }
        if (event === 'windup') sound.play('windup');
        if (event === 'strike') {
          sound.play('swipe');
          effects.burst(keeper.x + Math.sin(keeper.group.rotation.y) * 1.6, 0.1, keeper.z + Math.cos(keeper.group.rotation.y) * 1.6, DUST);
          if (safe <= 0 && keeper.reaches(at.x, at.z)) netted();
          else overlay.shout('MISSED', keeper.x, 3.1, keeper.z, 'plain', 'small', 0.7);
        }
        if (closing <= 0 && left <= 0) { left = 0; finish(true); }
      }

      animate(dt);
      place(dt, false);
      sound.update(dt, closing <= 0, left < 12 ? 1 : 0);

      pointers.length = 0;
      if (closing <= 0) {
        const next = picnics.nearest(at.x, at.z);
        if (next) pointers.push({ x: next.x, y: 1, z: next.z, tone: 'accent', label: '' });
        pointers.push({ x: keeper.x, y: 1.2, z: keeper.z, tone: 'danger', label: '!' });
      }
      overlay.draw(dt, camera, pointers, hintNow(input), kit.reducedMotion);
      readouts();

      if (closing > 0 && result) {
        closing -= dt;
        if (closing <= 0) {
          running = false;
          ended = true;
          overlay.clear();
          kit.end(result);
        }
      }
    },

    idle(dt) {
      if (running) {
        // The player quit to the title in the middle of a round.
        running = false;
        ended = false;
        reset();
        facing = 0.25;
        keeper.reset(-13.5, -4);
      }
      velocity.set(0, 0, 0);
      safe = 0;
      if (ended) facing = turnTo(facing, view + 0.25, 5, dt);
      animate(dt);
      // The markers are for playing by, and stand in front of the picture.
      for (const picnic of picnics.list) picnic.marker.visible = false;
      if (ended) keeper.update(dt, clock, { x: at.x, z: at.z, vx: 0, vz: 0 }, 0, posts, false);
      pose(dt, false);
      sound.update(dt, false, 0);
    },

    snapshot() {
      return {
        score,
        progress: Math.max(0, Math.min(1, 1 - left / ROUND_SECONDS)),
        health: Math.max(0, feathers / FEATHERS),
        stats: {
          speed: Math.round(Math.hypot(velocity.x, velocity.z) * 10) / 10,
          pile: sandwiches.carried,
          streak,
          feathers,
          honkRange: HONK.range,
          keeperSpeed: Math.round(keeper.speed * 10) / 10,
          secondsLeft: Math.round(Math.max(0, left) * 10) / 10,
        },
      };
    },

    resize() { fitView(); },
  };
}
