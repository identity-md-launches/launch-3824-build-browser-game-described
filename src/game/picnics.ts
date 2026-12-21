// The taxpayers. Seven blankets, two people on each, and four more that drop
// out of the sky at the picnic rush. Honk near them and up go their arms and
// their lunch; a while later the basket has more.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Post } from './park';
import { ball, box, cone, ease, join, PAINTED, part, pill, solid, toon, tube } from './shapes';
import { COLOR } from './tuning';

const SPOTS: Array<[number, number, number]> = [
  [0, 3.4, 0], [-9.6, 7, 0.5], [10.4, 6.6, -0.4], [-11, -5.4, 0.2], [-2.6, -10.8, -0.3], [12, -7.4, 0.35], [-7.2, 13.4, 0.1],
  // The rush: these fall in from above.
  [2.8, 12.6, 0.2], [-4.6, -6.6, -0.3], [7.8, -12, 0.4], [-9.6, -14.2, 0.1],
];
/** How high a blanket starts when it drops in, and how long the fall takes. */
const DROP_FROM = 14;
const DROP_SECONDS = 0.7;
const SHIRTS = [0xff6f59, 0x3d7edb, 0xffc93c, 0x8b5fd1, 0x18a999, 0xff8fb8, 0xf2f2f2];
const HAIR = [0x3b2416, 0xd99a3a, 0x1d1a22, 0xa8452a, 0xcfc9c0];
const SKIN = [0xf6c9a0, 0xc98a5a, 0x8a5a3a, 0xffdcc0];
const CRIES = ['MY LUNCH!', 'NOT AGAIN!', 'TAKE IT!', 'IT HAS A HAT!', 'I PAID LAST WEEK!', 'WHY A GOOSE?', 'AAAAH!', 'THE CRUSTS TOO?'];

interface Person {
  group: THREE.Group;
  arms: [THREE.Mesh, THREE.Mesh];
  mouth: THREE.Mesh;
  lunch: THREE.Mesh;
  x: number;
  z: number;
  facing: number;
  fright: number;
  phase: number;
  hands: number;
}

export interface Picnic {
  x: number;
  z: number;
  restock: number;
  people: Person[];
  marker: THREE.Mesh;
  /** Out on the lawn. A closed picnic is not there at all. */
  open: boolean;
  /** 1 at the top of its fall from the sky, 0 once it has landed. */
  fall: number;
  /** Everything of it that drops in together. */
  parts: THREE.Object3D[];
  posts: Post[];
}

export interface Taxed {
  /** How many people had lunch to lose. */
  people: number;
  picnics: Picnic[];
}

export interface Picnics {
  /** What nobody walks through: the people of the open picnics. */
  posts(): Post[];
  list: Picnic[];
  /** Back to the first `count` picnics out, all stocked. */
  reset(count: number): void;
  /** Brings the first `count` picnics out, dropping in the new ones. Returns those that are new. */
  open(count: number): Picnic[];
  /**
   * A honk at x, z. Everyone in range jumps; each stocked picnic in range drops
   * `each` sandwiches a person through `drop`, and refills in `restock` seconds.
   */
  honk(x: number, z: number, range: number, each: number, restock: number, drop: (x: number, y: number, z: number, angle: number) => void): Taxed;
  /** The nearest picnic with lunch left. */
  nearest(x: number, z: number): Picnic | null;
  cry(): string;
  /**
   * `fling` is how high a fright throws people, 1 at the start of the round.
   * Returns the picnics that landed this frame.
   */
  update(dt: number, clock: number, gooseX: number, gooseZ: number, fling: number): Picnic[];
  /** The picnics whose baskets filled up again during the last update. */
  refilled: Picnic[];
}

function checks(kit: Kit, color: string): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#fff8ea';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 4; i += 1) {
      ctx.fillRect(i * 32, 0, 16, 128);
      ctx.fillRect(0, i * 32, 128, 16);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function buildPicnics(kit: Kit, scene: THREE.Scene, lunchShape: THREE.BufferGeometry): Picnics {
  const cloths = ['#d8342c', '#2f6fd0', '#2f8f4a'].map((color) => new THREE.MeshToonMaterial({ map: checks(kit, color), gradientMap: PAINTED.gradientMap }));
  const clothShape = new THREE.BoxGeometry(3.3, 0.06, 2.7);
  const armShape = (color: number, skin: number): THREE.BufferGeometry => join([
    part(pill(0.09, 0.3), color, [0, -0.2, 0]),
    part(ball(0.1, 8), skin, [0, -0.46, 0]),
  ]);
  const mouthShape = ball(0.075, 8);
  const mouthMaterial = toon(0x5a1420);
  const markerShape = cone(0.26, 0.5, 4).rotateX(Math.PI);
  const markerMaterial = new THREE.MeshBasicMaterial({ color: COLOR.brass });
  const seat = (n: number, x: number, z: number, facing: number, posts: Post[]): Person => {
    const shirt = SHIRTS[n % SHIRTS.length];
    const skin = SKIN[(n * 3) % SKIN.length];
    const hair = HAIR[(n * 2) % HAIR.length];
    const pants = n % 2 ? 0x39506e : 0x6d5a48;
    const parts = [
      part(pill(0.27, 0.42), shirt, [0, 0.5, 0]),
      part(pill(0.12, 0.5), pants, [0.17, 0.16, 0.36], [Math.PI / 2, 0, -0.2]),
      part(pill(0.12, 0.5), pants, [-0.17, 0.16, 0.36], [Math.PI / 2, 0, 0.2]),
      part(ball(0.27, 14), skin, [0, 1.18, 0]),
      part(ball(0.04, 6), COLOR.black, [0.1, 1.23, 0.245]),
      part(ball(0.04, 6), COLOR.black, [-0.1, 1.23, 0.245]),
      part(ball(0.285, 12), hair, [0, 1.25, -0.05], [0, 0, 0], [1, 0.9, 0.95]),
    ];
    if (n % 3 === 0) {
      parts.push(part(tube(0.46, 0.46, 0.04, 16), 0xf0d58c, [0, 1.38, 0]));
      parts.push(part(tube(0.22, 0.27, 0.2, 14), 0xf0d58c, [0, 1.48, 0]));
    } else if (n % 3 === 1) {
      parts.push(part(ball(0.15, 8), hair, [0, 1.56, -0.08]));
    }
    const group = new THREE.Group();
    group.add(solid(parts));
    const arm = (side: number): THREE.Mesh => {
      const mesh = new THREE.Mesh(armShape(shirt, skin), PAINTED);
      mesh.position.set(side * 0.3, 0.82, 0);
      mesh.castShadow = true;
      group.add(mesh);
      return mesh;
    };
    const mouth = new THREE.Mesh(mouthShape, mouthMaterial);
    mouth.position.set(0, 1.08, 0.24);
    group.add(mouth);
    const lunch = new THREE.Mesh(lunchShape, PAINTED);
    lunch.position.set(0, 0.86, 0.5);
    lunch.scale.setScalar(0.8);
    lunch.castShadow = true;
    group.add(lunch);
    group.position.set(x, 0.03, z);
    group.rotation.y = facing;
    scene.add(group);
    posts.push({ x, z, r: 0.42 });
    return { group, arms: [arm(1), arm(-1)], mouth, lunch, x, z, facing, fright: 0, phase: n * 1.7, hands: 0 };
  };

  const list: Picnic[] = SPOTS.map(([x, z, turn], i) => {
    const cloth = new THREE.Mesh(clothShape, cloths[i % cloths.length]);
    cloth.position.set(x, 0.03, z);
    cloth.rotation.y = turn;
    cloth.receiveShadow = true;
    scene.add(cloth);
    const basket = solid([
      part(box(0.72, 0.4, 0.48), 0xb9803f, [0, 0.26, 0]),
      part(box(0.78, 0.07, 0.54), 0x8f5c28, [0, 0.47, 0]),
      part(new THREE.TorusGeometry(0.28, 0.035, 6, 14, Math.PI), 0x8f5c28, [0, 0.47, 0]),
      part(tube(0.24, 0.2, 0.04, 14), COLOR.white, [0.72, 0.09, 0.4]),
      part(ball(0.11, 8), COLOR.tie, [0.72, 0.18, 0.4]),
      part(tube(0.07, 0.07, 0.36, 8), 0x3f9a6a, [-0.62, 0.24, 0.46]),
    ]);
    basket.position.set(x, 0.03, z);
    basket.rotation.y = turn;
    scene.add(basket);
    const posts: Post[] = [];
    const people = [1, -1].map((side, j) => seat(i * 2 + j, x + Math.cos(turn) * side * 1.2, z - Math.sin(turn) * side * 1.2, turn - (side * Math.PI) / 2 + side * 0.45, posts));
    const marker = new THREE.Mesh(markerShape, markerMaterial);
    marker.position.set(x, 2.6, z);
    scene.add(marker);
    const parts: THREE.Object3D[] = [cloth, basket, ...people.map((p) => p.group)];
    return { x, z, restock: 0, people, marker, open: true, fall: 0, parts, posts };
  });

  /** Puts a picnic where it is in its fall, or hides it. */
  const show = (picnic: Picnic): void => {
    const y = picnic.fall * picnic.fall * DROP_FROM;
    for (const thing of picnic.parts) {
      thing.visible = picnic.open;
      thing.position.y = 0.03 + y;
    }
    picnic.marker.visible = picnic.open && picnic.fall <= 0 && picnic.restock <= 0;
  };

  const landed: Picnic[] = [];
  const refilled: Picnic[] = [];
  let cries = 0;
  return {
    posts() {
      const all: Post[] = [];
      for (const picnic of list) if (picnic.open) all.push(...picnic.posts);
      return all;
    },
    list,
    refilled,
    reset(count) {
      list.forEach((picnic, i) => {
        picnic.restock = 0;
        picnic.open = i < count;
        picnic.fall = 0;
        for (const person of picnic.people) { person.fright = 0; person.hands = 0; }
        show(picnic);
      });
    },
    open(count) {
      const fresh: Picnic[] = [];
      list.forEach((picnic, i) => {
        if (i >= count || picnic.open) return;
        picnic.open = true;
        picnic.fall = 1;
        picnic.restock = 0;
        fresh.push(picnic);
        show(picnic);
      });
      return fresh;
    },
    honk(x, z, range, each, restock, drop) {
      const taxed: Taxed = { people: 0, picnics: [] };
      for (const picnic of list) {
        if (!picnic.open || picnic.fall > 0) continue;
        const near = picnic.people.filter((p) => Math.hypot(p.x - x, p.z - z) < range);
        if (near.length === 0) continue;
        const stocked = picnic.restock <= 0;
        // One of them in earshot is enough: panic is catching.
        for (const person of picnic.people) person.fright = 1;
        if (!stocked) continue;
        picnic.restock = restock;
        taxed.picnics.push(picnic);
        for (const person of picnic.people) {
          taxed.people += 1;
          const out = Math.atan2(person.x - picnic.x, person.z - picnic.z);
          for (let k = 0; k < each; k += 1) {
            const side = k % 2 === 0 ? 1 : -1;
            drop(person.x, 1.3, person.z, out + side * (0.35 + Math.random() * 0.6 + k * 0.12));
          }
        }
      }
      return taxed;
    },
    nearest(x, z) {
      let best: Picnic | null = null;
      let least = Infinity;
      for (const picnic of list) {
        const d = Math.hypot(picnic.x - x, picnic.z - z);
        if (picnic.open && picnic.fall <= 0 && picnic.restock <= 0 && d < least) { least = d; best = picnic; }
      }
      return best;
    },
    cry() { cries += 1; return CRIES[cries % CRIES.length]; },
    update(dt, clock, gooseX, gooseZ, fling) {
      landed.length = 0;
      refilled.length = 0;
      for (const picnic of list) {
        if (!picnic.open) continue;
        if (picnic.fall > 0) {
          picnic.fall = Math.max(0, picnic.fall - dt / DROP_SECONDS);
          if (picnic.fall <= 0) landed.push(picnic);
          show(picnic);
          if (picnic.fall > 0) continue;
        }
        const had = picnic.restock > 0;
        picnic.restock = Math.max(0, picnic.restock - dt);
        const stocked = picnic.restock <= 0;
        if (had && stocked) {
          for (const person of picnic.people) person.hands = 0;
          refilled.push(picnic);
        }
        picnic.marker.visible = stocked;
        picnic.marker.position.y = 2.55 + Math.sin(clock * 5 + picnic.x) * 0.16;
        picnic.marker.rotation.y = clock * 2;
        for (const person of picnic.people) {
          person.fright = Math.max(0, person.fright - dt * 0.55);
          person.hands = ease(person.hands, stocked ? 1 : 0, 9, dt);
          const scared = person.fright > 0.25 ? 1 : person.fright * 4;
          const shake = Math.sin(clock * 34 + person.phase) * scared;
          person.group.position.y = 0.03 + (person.fright > 0.62 ? Math.sin(((1 - person.fright) / 0.38) * Math.PI) * 0.75 * fling : 0);
          person.group.rotation.z = shake * 0.07;
          const toward = Math.atan2(gooseX - person.x, gooseZ - person.z);
          person.group.rotation.y = person.facing + Math.atan2(Math.sin(toward - person.facing), Math.cos(toward - person.facing)) * scared * 0.6;
          // Down by the side, up holding lunch, or thrown in the air.
          const rest = -0.35 - person.hands * 0.95 + Math.sin(clock * 2 + person.phase) * 0.06;
          const lift = rest + (-2.9 - rest) * scared + shake * 0.35;
          person.arms[0].rotation.set(lift, 0, scared * 0.35 - person.hands * 0.4 * (1 - scared));
          person.arms[1].rotation.set(lift, 0, -scared * 0.35 + person.hands * 0.4 * (1 - scared));
          person.mouth.scale.set(0.8 + scared, 0.35 + scared * 1.7, 0.6);
          person.lunch.visible = stocked;
          person.lunch.scale.setScalar(0.8 * person.hands);
          person.lunch.rotation.y = person.phase;
        }
      }
      return landed;
    },
  };
}
