// The park: a mown lawn with a path and a duck pond, hedged all round, with
// trees beyond. GOOSE TAX is chalked across the middle of the lawn and painted
// on the sign by the start. Built once; only the sky changes, warming toward a
// tax-season sunset as the brackets go up.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ball, box, cone, join, PAINTED, part, solid, toon, tube, type Triple } from './shapes';
import { COLOR, HALF } from './tuning';

/** Something round that nobody walks through. */
export interface Post { x: number; z: number; r: number }

export interface Park {
  posts: Post[];
  /** The trees alone: the only posts tall enough to hide the goose. */
  trees: Post[];
  inPond(x: number, z: number): boolean;
  /** Keeps the shadows round a place, and the water moving. `glow` is 0 to 1, how far the sky has gone gold. */
  update(clock: number, x: number, z: number, glow: number): void;
}

const POND = { x: 4.6, z: -4.6, r: 3.5 };
const TREES: Array<[number, number, number]> = [
  [-13.6, 11.8, 1.1], [14.6, 11, 1], [-15.4, -12.4, 1.15],
  [14.8, -13.6, 1.1], [-15.6, 2.4, 0.95], [15.8, -1.4, 1], [5.6, -15.2, 1], [10.8, 15.8, 0.9],
];

/** A lawn drawn on a canvas: mower stripes, tufts, daisies and a worn path. */
function lawnTexture(kit: Kit): THREE.CanvasTexture {
  const size = 1024;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const css = (color: number): string => `#${color.toString(16).padStart(6, '0')}`;
    const stripes = 12;
    for (let i = 0; i < stripes; i += 1) {
      ctx.fillStyle = css(i % 2 ? COLOR.grass : COLOR.grassDark);
      ctx.fillRect((i * size) / stripes, 0, size / stripes + 1, size);
    }
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#b99554';
    const walk = (width: number): void => {
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(-20, size * 0.62);
      ctx.bezierCurveTo(size * 0.3, size * 0.5, size * 0.42, size * 0.82, size * 0.62, size * 0.66);
      ctx.bezierCurveTo(size * 0.8, size * 0.52, size * 0.86, size * 0.5, size + 20, size * 0.44);
      ctx.stroke();
    };
    walk(66);
    ctx.strokeStyle = css(COLOR.path);
    walk(54);
    for (let i = 0; i < 1500; i += 1) {
      const daisy = i % 14 === 0;
      ctx.fillStyle = daisy ? '#f4ecd2' : i % 2 ? 'rgba(16, 52, 20, 0.35)' : 'rgba(150, 205, 95, 0.22)';
      ctx.beginPath();
      ctx.arc(Math.random() * size, Math.random() * size, daisy ? 2 : 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const NAME_FACE = '900 {size}px ui-sans-serif, system-ui, -apple-system, sans-serif';
const SUNSET = 0xffb36b;
const FAR_TREES = 46;
const FAR_LOW = 26;

/** Words on a canvas, as a texture: the game's name where the goose can see it. */
function words(kit: Kit, width: number, height: number, paint: (ctx: CanvasRenderingContext2D, font: (size: number) => string) => void): THREE.CanvasTexture {
  const canvas = kit.canvas2d(width, height);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    paint(ctx, (size) => NAME_FACE.replace('{size}', String(Math.round(size))));
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function treeGeometry(): THREE.BufferGeometry {
  return join([
    part(tube(0.24, 0.36, 1.5, 8), COLOR.trunk, [0, 0.75, 0]),
    part(ball(1.25, 12), COLOR.leaf, [0, 2.3, 0]),
    part(ball(0.9, 10), COLOR.leafLight, [0.55, 3, 0.35]),
    part(ball(0.8, 10), COLOR.leaf, [-0.7, 2.9, -0.3]),
  ]);
}

export function buildPark(kit: Kit, scene: THREE.Scene): Park {
  scene.background = new THREE.Color(COLOR.sky);
  scene.fog = new THREE.Fog(COLOR.sky, 38, 85);

  scene.add(new THREE.HemisphereLight(0xf2fbff, 0x7fae62, 1.7));
  const sun = new THREE.DirectionalLight(0xfff0cf, 2.5);
  // Low quality drops the shadows: the cheapest way to hold the frame rate on a
  // weak machine. Read again every frame (update), since Settings can change it mid-session.
  const map = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(map, map);
  sun.shadow.camera.left = -17;
  sun.shadow.camera.right = 17;
  sun.shadow.camera.top = 17;
  sun.shadow.camera.bottom = -17;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  const lawn = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2 + 2, HALF * 2 + 2).rotateX(-Math.PI / 2), new THREE.MeshToonMaterial({ map: lawnTexture(kit), gradientMap: PAINTED.gradientMap }));
  lawn.receiveShadow = true;
  scene.add(lawn);
  const beyond = new THREE.Mesh(new THREE.CircleGeometry(110, 40).rotateX(-Math.PI / 2), toon(COLOR.grassDark));
  beyond.position.y = -0.06;
  scene.add(beyond);

  // ---- the pond ------------------------------------------------------------
  const water = new THREE.Mesh(new THREE.CircleGeometry(POND.r, 40).rotateX(-Math.PI / 2), toon(COLOR.water));
  water.position.set(POND.x, 0.05, POND.z);
  water.receiveShadow = true;
  scene.add(water);
  const ripple = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xd8f4ff, transparent: true, opacity: 0.4 }));
  ripple.position.set(POND.x, 0.07, POND.z);
  scene.add(ripple);
  const shore: THREE.BufferGeometry[] = [part(new THREE.TorusGeometry(POND.r, 0.24, 6, 40), 0xc8b48a, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 0.6])];
  for (let i = 0; i < 5; i += 1) {
    const a = i * 1.9 + 0.4;
    shore.push(part(tube(0.42, 0.42, 0.04, 9), 0x49a044, [Math.cos(a) * 2.5, 0.08, Math.sin(a) * 2.5]));
    if (i % 2 === 0) shore.push(part(cone(0.16, 0.24, 6), 0xff9ec6, [Math.cos(a) * 2.5, 0.2, Math.sin(a) * 2.5]));
  }
  const bank = solid(shore);
  bank.position.set(POND.x, 0.03, POND.z);
  scene.add(bank);

  // ---- hedge, benches and the sign, all one mesh -------------------------
  const edge: THREE.BufferGeometry[] = [];
  const side = HALF + 0.9;
  for (let i = -HALF; i <= HALF; i += 1.8) {
    for (const along of [-side, side]) {
      const lumpy = 0.86 + Math.random() * 0.3;
      edge.push(part(ball(1.1, 8), Math.random() < 0.5 ? COLOR.hedge : 0x33783c, [i, 0.45, along], [0, i, 0], [1.05, lumpy, 0.75]));
      edge.push(part(ball(1.1, 8), Math.random() < 0.5 ? COLOR.hedge : 0x33783c, [along, 0.45, i], [0, i, 0], [0.75, lumpy, 1.05]));
    }
  }
  const benches: Array<[number, number, number]> = [[-9.6, 1.2, 0.2], [13.4, 2.2, -0.35]];
  for (const [x, z, turn] of benches) {
    const at = (dx: number, y: number, dz: number): Triple => [x + dx * Math.cos(turn) + dz * Math.sin(turn), y, z - dx * Math.sin(turn) + dz * Math.cos(turn)];
    edge.push(part(box(2.2, 0.1, 0.6), 0xa8683a, at(0, 0.5, 0), [0, turn, 0]));
    edge.push(part(box(2.2, 0.45, 0.1), 0xa8683a, at(0, 0.95, -0.3), [-0.12, turn, 0]));
    edge.push(part(box(0.12, 0.5, 0.5), 0x3c4048, at(0.85, 0.25, 0), [0, turn, 0]));
    edge.push(part(box(0.12, 0.5, 0.5), 0x3c4048, at(-0.85, 0.25, 0), [0, turn, 0]));
  }
  // The sign nobody reads, on two posts by the start.
  edge.push(part(tube(0.07, 0.07, 1.9, 6), COLOR.trunk, [3, 0.95, 6]));
  edge.push(part(tube(0.07, 0.07, 1.9, 6), COLOR.trunk, [5, 0.95, 6]));
  edge.push(part(box(2.6, 1.3, 0.1), COLOR.tie, [4, 1.7, 6]));
  scene.add(solid(edge));
  const signFace = words(kit, 512, 256, (ctx, font) => {
    ctx.fillStyle = '#f6eccb';
    ctx.fillRect(10, 10, 492, 236);
    ctx.fillStyle = '#1d1a22';
    ctx.font = font(104);
    ctx.fillText('GOOSE', 256, 82);
    ctx.fillText('TAX', 256, 178);
    ctx.fillStyle = '#d92f2f';
    ctx.font = font(26);
    ctx.fillText('ALL LUNCHES TAXABLE', 256, 228);
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.2), new THREE.MeshToonMaterial({ map: signFace, gradientMap: PAINTED.gradientMap }));
  sign.position.set(4, 1.7, 6.056);
  sign.receiveShadow = true;
  scene.add(sign);

  // The name, chalked across the lawn the way a pitch is marked: read from where the goose stands.
  const chalk = words(kit, 1024, 220, (ctx, font) => {
    ctx.font = font(178);
    ctx.lineWidth = 16;
    ctx.strokeStyle = 'rgba(18, 48, 31, 0.45)';
    ctx.strokeText('GOOSE TAX', 512, 116);
    ctx.fillStyle = 'rgba(255, 250, 235, 0.92)';
    ctx.fillText('GOOSE TAX', 512, 116);
  });
  const name = new THREE.Mesh(
    new THREE.PlaneGeometry(13, 13 * (220 / 1024)).rotateX(-Math.PI / 2),
    new THREE.MeshToonMaterial({ map: chalk, gradientMap: PAINTED.gradientMap, transparent: true, depthWrite: false }),
  );
  name.position.set(-0.4, 0.03, 0.4);
  name.receiveShadow = true;
  scene.add(name);

  // ---- trees ---------------------------------------------------------------
  const place = new THREE.Object3D();
  const shape = treeGeometry();
  const plant = (spots: Array<[number, number, number]>, shadows: boolean): THREE.InstancedMesh => {
    const trees = new THREE.InstancedMesh(shape, PAINTED, spots.length);
    spots.forEach(([x, z, size], i) => {
      place.position.set(x, 0, z);
      place.rotation.y = i * 2.4;
      place.scale.setScalar(size);
      place.updateMatrix();
      trees.setMatrixAt(i, place.matrix);
    });
    trees.castShadow = shadows;
    trees.receiveShadow = shadows;
    trees.frustumCulled = false;
    scene.add(trees);
    return trees;
  };
  plant(TREES, true);
  // The far ring: the even places first, then the odd, so Low (which draws only
  // the first FAR_LOW) still has trees all the way round.
  const ring = FAR_TREES;
  const half = Math.ceil(ring / 2);
  const far = plant(Array.from({ length: ring }, (_, i): [number, number, number] => {
    const slot = i < half ? i * 2 : (i - half) * 2 + 1;
    const a = (slot / ring) * Math.PI * 2 + Math.random() * 0.08;
    const d = 34 + Math.random() * 14;
    return [Math.cos(a) * d, Math.sin(a) * d, 1.6 + Math.random() * 1.1];
  }), false);

  const trees: Post[] = TREES.map(([x, z, size]) => ({ x, z, r: 0.45 * size }));
  const posts: Post[] = [...trees];
  for (const [x, z] of benches) posts.push({ x, z, r: 0.95 });
  posts.push({ x: 3, z: 6, r: 0.25 }, { x: 4, z: 6, r: 0.25 }, { x: 5, z: 6, r: 0.25 });

  const day = new THREE.Color(COLOR.sky);
  const dusk = new THREE.Color(SUNSET);
  const sky = new THREE.Color(COLOR.sky);
  const fog = scene.fog;

  return {
    posts,
    trees,
    inPond: (x, z) => Math.hypot(x - POND.x, z - POND.z) < POND.r - 0.25,
    update(clock, x, z, glow) {
      const low = kit.quality === 'low';
      sun.castShadow = !low;
      far.count = low ? FAR_LOW : FAR_TREES;
      sky.lerpColors(day, dusk, glow * 0.8);
      scene.background = sky;
      if (fog) fog.color.copy(sky);
      sun.color.setRGB(1, 0.94 - glow * 0.14, 0.81 - glow * 0.3);
      sun.target.position.set(x, 0, z);
      sun.position.set(x + 9, 22, z + 8);
      const beat = (clock * 0.35) % 1;
      ripple.scale.setScalar(0.4 + beat * (POND.r - 0.7));
      ripple.material.opacity = (1 - beat) * 0.45;
    },
  };
}
