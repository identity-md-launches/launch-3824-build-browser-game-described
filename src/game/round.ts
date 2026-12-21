// One round: forty-five seconds of collection, in five tax brackets. Every
// nine seconds the goose, the honk, the lunches and the net all get bigger.
// This file holds the rules and moves everything; what each thing looks like
// is in the file named after it.
import * as THREE from 'three';
import type { Game, InputState, Kit, RunResult } from '../platform/kit/types';
import { createSound } from './audio';
import { CONFETTI, CRUMBS, DUST, Effects, FEATHERS_FLY, LANDING, LIGHT, SPLASH } from './effects';
import { buildGoose } from './goose';
import { buildKeeper, netShape } from './keeper';
import { Overlay, type Hint, type Pointer } from './overlay';
import { buildPark, type Post } from './park';
import { buildPicnics } from './picnics';
import { Sandwiches, sandwichGeometry } from './sandwiches';
import { ease, turnTo } from './shapes';
import { BRACKETS, bracketAt, FEATHERS, GOOSE, HALF, HONK, rankFor, ROUND_SECONDS, SPILL, START } from './tuning';

/** The corners the keeper starts from: always well off, never behind a tree. */
const GATES: Array<[number, number]> = [[-13.5, -4], [14.2, -4.6], [-8, -8.6]];
const STREAK_SECONDS = 1.6;
const CLOSING_SECONDS = 0.75;
/** The honk caption grows with the bracket. */
const HONKS = ['HONK!', 'HONK!!', 'HOOONK!', 'HOOOOONK!!', 'HOOOOOOONK!!!'];
const LAST_CALL = 5;
/** A grab streak is called out at every multiple of this. */
const STREAK_CALL = 5;
/** Baskets refilling further off than this go unannounced. */
const HEARD_WITHIN = 16;
/** What a honk that reaches nobody gets back: a caption, so even a miss is a joke. */
const SHRUGS = ['NOBODY HEARD', 'HONK? HELLO?', 'WASTED HONK', 'TAX-FREE ZONE'];

/** How fast the goose runs at a size: a bigger goose has longer legs. */
const topSpeed = (size: number): number => GOOSE.speed * (1 + (size / BRACKETS[0].goose - 1) * 0.35);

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
  // Fewer bits fly on Low, read at every burst so a change in Settings counts at once.
  const effects = new Effects(scene, 220, () => (kit.quality === 'low' ? 0.4 : kit.quality === 'medium' ? 0.75 : 1));
  /** Every action and hit lights up where it happened; softer when the player asked for less motion. */
  const flash = (x: number, y: number, z: number, color: number, power: number): void => effects.flash(x, y, z, color, kit.reducedMotion ? power * 0.4 : power);
  const overlay = new Overlay(kit.hud);
  const sound = createSound(kit);
  let posts: Post[] = [...park.posts, ...picnics.posts()];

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
  /** Seconds to the next slap of a webbed foot. */
  let stepIn = 0;
  let shrugs = 0;
  let closing = 0;
  /** The tax bracket, an index into BRACKETS. */
  let level = 0;
  /** How big the goose is drawn, easing toward the bracket's size. */
  let size = BRACKETS[0].goose;
  /** The sky's warmth, easing toward the bracket's. */
  let glow = 0;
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
    // The camera backs off as the goose grows, so the bigger honk still fits.
    const back = far * (1 + (size / BRACKETS[0].goose - 1) * 0.3);
    const flat = Math.cos(pitch) * back;
    camera.position.set(focus.x + Math.sin(yaw) * flat, 0.9 + Math.sin(pitch) * back, focus.z + Math.cos(yaw) * flat);
    if (shake > 0.002) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.exp(-dt * 7);
    }
    camera.lookAt(focus.x, 0.9, focus.z);
  };

  /** The closing shot backs off and rises as the goose grows, so its hat stays in the frame. 1 on the title screen. */
  const shot = (): number => size / BRACKETS[0].goose;
  const menuReach = (): number => (camera.aspect > 1 ? 5.6 : 10.5) * shot();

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
    camera.position.y += ((wide ? 2.1 : 3.4) * shot() - camera.position.y) * k;
    camera.position.z += (z - camera.position.z) * k;
    // Beside the panel when there is width for it, above it when there is not.
    const aside = wide ? -reach * 0.35 : 0;
    camera.lookAt(at.x + Math.cos(a) * aside, (wide ? 1.35 : -2) * shot(), at.z - Math.sin(a) * aside);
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
        { label: 'Tax bracket reached', value: `${level + 1} of ${BRACKETS.length}` },
        { label: 'Feathers left', value: `${feathers} of ${FEATHERS}` },
      ],
    };
    closing = CLOSING_SECONDS;
    view = clearView();
    sound.play(won ? 'win' : 'bagged');
    if (won) {
      goose.honk();
      keeper.giveUp();
      overlay.banner('TAX SEASON OVER!', `${plural(score, 'sandwich')}: ${rank.title}`, 'accent');
      effects.burst(at.x, 2, at.z, CONFETTI);
      flash(at.x, 3, at.z, LIGHT.grab, 60);
    } else {
      keeper.gloat();
      // The net is as big as the goose has grown, so it goes over all of it.
      caughtNet.scale.setScalar(grown());
      caughtNet.position.set(at.x, 2.6 * grown(), at.z);
      caughtNet.visible = true;
      overlay.banner('BAGGED!', `${plural(score, 'sandwich')}: ${rank.title}`, 'danger');
      flash(at.x, 2.5, at.z, LIGHT.hit, 70);
    }
  };

  const grown = (): number => size / BRACKETS[0].goose;

  const honk = (): void => {
    const bracket = BRACKETS[level];
    ready = HONK.cooldown;
    hush = 0.5;
    honks += 1;
    goose.honk();
    goose.beak.getWorldPosition(mouth);
    effects.honk(at.x, at.z, bracket.range, 3 + level * 2);
    flash(mouth.x, mouth.y + 0.6, mouth.z, LIGHT.honk, 18 + level * 12);
    sound.honk(level);
    overlay.shout(HONKS[level], mouth.x + Math.cos(yaw) * 2.3, 1.7 * grown(), mouth.z - Math.sin(yaw) * 2.3, 'plain', 'large', 0.5 + level * 0.08, 'honk');
    if (!kit.reducedMotion) shake = Math.max(shake, 0.22 + level * 0.12);
    const throwAt = 1 + level * 0.22;
    const hit = picnics.honk(at.x, at.z, bracket.range, bracket.each, bracket.restock, (x, y, z, angle) => sandwiches.toss(x, y, z, angle, (2.2 + Math.random() * 1.1) * throwAt));
    if (hit.people > 0) {
      taxed += hit.people;
      sound.play('scream');
      for (const picnic of hit.picnics) {
        overlay.shout(picnics.cry(), picnic.x, 2.4, picnic.z, 'accent', 'medium', 1.3);
        effects.burst(picnic.x, 1.2, picnic.z, CRUMBS);
      }
      if (hit.picnics.length >= 3) overlay.shout(`${hit.picnics.length} PICNICS AT ONCE!`, at.x, 4.2 * grown(), at.z, 'accent', 'large', 1.2, 'combo');
    } else {
      sound.play('empty');
      shrugs += 1;
      overlay.shout(SHRUGS[shrugs % SHRUGS.length], at.x, 3 * grown(), at.z, 'plain', 'small', 0.9, 'honk');
    }
  };

  const netted = (): void => {
    feathers -= 1;
    const dx = at.x - keeper.x;
    const dz = at.z - keeper.z;
    const d = Math.hypot(dx, dz) || 1;
    effects.burst(at.x, 1.2, at.z, FEATHERS_FLY);
    flash(at.x, 2, at.z, LIGHT.hit, 55);
    if (!kit.reducedMotion) { shake = Math.max(shake, 0.7); overlay.hurt(); }
    if (feathers <= 0) { finish(false); return; }
    knock.set((dx / d) * 11, 0, (dz / d) * 11);
    safe = 1.3;
    hush = 1.1;
    streak = 0;
    sound.play('hit');
    score -= sandwiches.spill(Math.min(SPILL, Math.ceil(score / 3)), at.x, at.z);
    overlay.shout(feathers === 1 ? 'LAST FEATHER!' : 'OW! MY FEATHERS!', at.x, 2.8, at.z, 'danger', 'medium', 1.2, 'hurt');
  };

  const steer = (dt: number, input: InputState): void => {
    yaw -= input.look.x;
    pitch = Math.max(0.5, Math.min(1.2, pitch - input.look.y));
    const { x: mx, y: my } = input.move;
    // A bigger goose has longer legs.
    const speed = topSpeed(size);
    const wantX = (Math.cos(yaw) * mx - Math.sin(yaw) * my) * speed;
    const wantZ = (-Math.sin(yaw) * mx - Math.cos(yaw) * my) * speed;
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
      const least = post.r + GOOSE.radius * 0.8 * grown();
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
    const got = sandwiches.gather(at.x, at.z, GOOSE.reach * grown());
    if (got === 0) return;
    score += got;
    const before = streak;
    streak += got;
    if (streak >= STREAK_CALL && Math.floor(streak / STREAK_CALL) > Math.floor(before / STREAK_CALL)) {
      overlay.shout(`STREAK x${streak}!`, at.x - 1.2, 3 * grown(), at.z, 'accent', 'large', 1, 'streak');
      sound.play('streak');
      effects.burst(at.x, 2 * grown(), at.z, CONFETTI);
    }
    streakLeft = STREAK_SECONDS;
    sound.grab(streak);
    bestStreak = Math.max(bestStreak, streak);
    effects.burst(at.x, 1.1 * grown(), at.z, CRUMBS);
    flash(at.x, 2.2 * grown(), at.z, LIGHT.grab, 10 + got * 3);
    goose.gulp();
    overlay.shout(`+${got}`, at.x + (Math.random() - 0.5), 2.4 * grown(), at.z, 'plain', got >= 5 ? 'large' : 'medium', 0.6, 'grab');
    const rank = rankFor(score);
    if (rankFor(score - got).title !== rank.title) {
      overlay.shout(`${rank.title.toUpperCase()}!`, at.x, 3.6 * grown(), at.z, 'accent', 'large', 1.4, 'rank');
      effects.burst(at.x, 2.4 * grown(), at.z, CONFETTI);
      sound.play('rank');
    }
  };

  /** The next tax bracket: everything gets bigger, and the screen says so. */
  const hike = (to: number): void => {
    level = to;
    // The kit writes a meter's label only when it makes the meter: drop it, and
    // readouts() makes it again, in the same place, with the new bracket's label.
    kit.hud.meter('hike', '', null);
    const bracket = BRACKETS[level];
    keeper.setPace(topSpeed(bracket.goose));
    overlay.banner(bracket.caption, bracket.detail, level === BRACKETS.length - 1 ? 'danger' : 'accent');
    sound.play('hike');
    keeper.setNet(bracket.net);
    effects.burst(at.x, 2 * grown(), at.z, CONFETTI);
    flash(at.x, 4, at.z, LIGHT.hike, 45);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.35);
    const fresh = picnics.open(bracket.picnics);
    if (fresh.length > 0) {
      posts = [...park.posts, ...picnics.posts()];
      for (const picnic of fresh) overlay.shout('INCOMING!', picnic.x, 3, picnic.z, 'accent', 'medium', 1.1, '', true);
    }
  };

  const honkKey = (input: InputState): string => (input.device === 'touch' ? 'Tap the Honk button' : input.device === 'gamepad' ? 'Right trigger or A' : 'Click or press Space');

  /** One hint at a time, and only until the player has done the thing once. */
  const hintNow = (input: InputState): Hint | null => {
    if (score > 0 || closing > 0 || hush > 0) return null;
    const lying = sandwiches.nearest(at.x, at.z);
    if (lying) return { x: lying.x, z: lying.z, text: 'GRAB IT', detail: '' };
    const target = picnics.nearest(at.x, at.z);
    if (!target) return null;
    const near = target.people.some((p) => Math.hypot(p.x - at.x, p.z - at.z) < BRACKETS[level].range);
    if (near) return { x: at.x, z: at.z, text: 'HONK!', detail: honkKey(input) };
    return { x: target.x, z: target.z, text: 'LUNCH', detail: input.device === 'touch' ? 'Drag to waddle over' : 'Waddle over here' };
  };

  const readouts = (): void => {
    kit.hud.counter('sandwiches', 'Sandwiches', String(score));
    kit.hud.counter('time', 'Time', String(Math.ceil(Math.max(0, left))));
    kit.hud.meter('feathers', 'Feathers', feathers / FEATHERS);
    const next = level + 1 < BRACKETS.length ? BRACKETS[level + 1] : null;
    const elapsed = ROUND_SECONDS - left;
    const start = BRACKETS[level].at;
    kit.hud.meter('hike', next ? `Tax bracket ${level + 1} of ${BRACKETS.length}` : 'Top tax bracket', next ? (elapsed - start) / (next.at - start) : 1);
    const rank = rankFor(score);
    kit.hud.objective(honks === 0 ? 'Honk at a picnic' : score === 0 ? 'Grab the sandwiches' : rank.next ? `${rank.missing} more: ${rank.next}` : 'Tax Authority. Keep honking');
  };

  /** Everything that moves whether or not a round is being played. */
  const animate = (dt: number): void => {
    clock += dt;
    const pace = Math.min(1, Math.hypot(velocity.x, velocity.z) / (GOOSE.speed * grown()));
    // Grows with a boing: it overshoots its new size and settles.
    const want = BRACKETS[level].goose;
    size = ease(size, want, 5, dt);
    const boing = kit.reducedMotion ? 0 : Math.sin(clock * 22) * Math.min(0.25, Math.abs(want - size)) * 0.8;
    goose.group.scale.setScalar(size + boing);
    glow = ease(glow, BRACKETS[level].glow, 1.5, dt);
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
    for (const picnic of picnics.update(dt, clock, at.x, at.z, 1 + level * 0.45)) {
      effects.burst(picnic.x, 0.3, picnic.z, LANDING);
      flash(picnic.x, 2, picnic.z, LIGHT.hike, 25);
      sound.play('land');
      if (!kit.reducedMotion) shake = Math.max(shake, 0.3);
    }
    sandwiches.update(dt, goose.back, HALF - 0.8, 1 + level * 0.2);
    effects.update(dt);
    park.update(clock, at.x, at.z, glow);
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
    stepIn = 0;
    shrugs = 0;
    view = 0;
    hush = 0;
    closing = 0;
    level = 0;
    size = BRACKETS[0].goose;
    glow = 0;
    result = null;
    swimming = false;
    caughtNet.visible = false;
    picnics.reset(BRACKETS[0].picnics);
    posts = [...park.posts, ...picnics.posts()];
    keeper.setNet(1);
    keeper.setPace(topSpeed(BRACKETS[0].goose));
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
      kit.hud.meter('hike', '', null);
      readouts();
      sound.play('whistle');
      overlay.banner(BRACKETS[0].caption, BRACKETS[0].detail, 'accent');
    },

    update(dt, input) {
      if (!running) return;
      const live = closing <= 0;
      if (live) {
        const before = Math.ceil(left);
        left -= dt;
        if (left < 5.5 && Math.ceil(left) !== before && left > 0) {
          sound.play('tick');
          if (Math.ceil(left) < LAST_CALL) overlay.shout(String(Math.ceil(left)), at.x + 1.4, 3.4 * grown(), at.z, 'danger', 'large', 0.8, 'count');
        }
        if (before > LAST_CALL && left <= LAST_CALL) {
          overlay.shout('LAST CALL!', at.x, 4 * grown(), at.z, 'danger', 'large', 1.2, 'count');
          sound.play('siren');
          flash(at.x, 4, at.z, LIGHT.hit, 30);
        }
        const due = bracketAt(ROUND_SECONDS - left);
        if (due > level) hike(due);
        safe = Math.max(0, safe - dt);
        hush = Math.max(0, hush - dt);
        ready = Math.max(0, ready - dt);
        steer(dt, input);
        const wet = park.inPond(at.x, at.z);
        if (wet !== swimming) {
          swimming = wet;
          for (let i = 0; i < 4; i += 1) effects.burst(at.x, 0.3, at.z, SPLASH);
          sound.play('splash');
          overlay.shout(wet ? 'SPLOSH!' : 'DRIP DRIP', at.x, 2.6 * grown(), at.z, 'plain', wet ? 'medium' : 'small', 0.8, 'splash');
          if (wet && !kit.reducedMotion) shake = Math.max(shake, 0.2);
        }
        // Any button honks. There is nothing else for a goose to press.
        if (ready <= 0 && (input.pressed('primary') || input.pressed('jump') || input.pressed('use'))) honk();
        // Webbed feet slap faster the faster it goes.
        const pace = Math.hypot(velocity.x, velocity.z) / topSpeed(size);
        stepIn -= dt;
        if (pace > 0.25 && stepIn <= 0) {
          stepIn = 0.3 / Math.max(0.6, pace);
          sound.step(level, swimming);
        }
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
        if (event === 'spotted') { sound.play('whistle'); overlay.shout('OI! GOOSE!', keeper.x, 3.4, keeper.z, 'danger', 'medium', 1.2, 'keeper'); }
        if (event === 'windup') {
          sound.play('windup');
          overlay.shout('SWING!', keeper.x, 3.4, keeper.z, 'danger', 'medium', 0.7, 'keeper');
          flash(keeper.x, 2.4, keeper.z, LIGHT.hit, 14);
        }
        if (event === 'strike') {
          sound.play('swipe');
          effects.burst(keeper.x + Math.sin(keeper.group.rotation.y) * 1.6, 0.1, keeper.z + Math.cos(keeper.group.rotation.y) * 1.6, DUST);
          if (safe <= 0 && keeper.reaches(at.x, at.z)) netted();
          else overlay.shout('MISSED', keeper.x, 3.1, keeper.z, 'plain', 'small', 0.7, 'keeper');
        }
        if (closing <= 0 && left <= 0) { left = 0; finish(true); }
      }

      animate(dt);
      if (live) {
        let rang = false;
        for (const picnic of picnics.refilled) {
          if (Math.hypot(picnic.x - at.x, picnic.z - at.z) > HEARD_WITHIN) continue;
          overlay.shout('MORE LUNCH!', picnic.x, 2.8, picnic.z, 'accent', 'small', 1, '', true);
          effects.burst(picnic.x, 1.4, picnic.z, CRUMBS);
          rang = true;
        }
        if (rang) sound.play('restock');
      }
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
          honkRange: BRACKETS[level].range,
          bracket: level + 1,
          gooseSize: Math.round(size * 100) / 100,
          keeperSpeed: Math.round(keeper.speed * 10) / 10,
          secondsLeft: Math.round(Math.max(0, left) * 10) / 10,
        },
      };
    },

    resize() { fitView(); },
  };
}
