// Everything solid in the park is a handful of simple shapes painted by vertex
// and joined into one mesh, all drawn with the same four-step toon material.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export type Triple = [number, number, number];

/** One painted shape, moved into place. */
export function part(shape: THREE.BufferGeometry, color: number, at: Triple = [0, 0, 0], turn: Triple = [0, 0, 0], scale: Triple = [1, 1, 1]): THREE.BufferGeometry {
  const made = shape.index ? shape.toNonIndexed() : shape.clone();
  shape.dispose();
  made.deleteAttribute('uv');
  made.applyMatrix4(new THREE.Matrix4().compose(
    new THREE.Vector3(at[0], at[1], at[2]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(turn[0], turn[1], turn[2])),
    new THREE.Vector3(scale[0], scale[1], scale[2]),
  ));
  const paint = new THREE.Color(color);
  const count = made.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    colors[i * 3] = paint.r;
    colors[i * 3 + 1] = paint.g;
    colors[i * 3 + 2] = paint.b;
  }
  made.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return made;
}

export function join(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const joined = mergeGeometries(parts);
  for (const p of parts) p.dispose();
  return joined;
}

export const ball = (r: number, detail = 14): THREE.BufferGeometry => new THREE.SphereGeometry(r, detail, Math.max(6, Math.floor(detail * 0.7)));
export const box = (w: number, h: number, d: number): THREE.BufferGeometry => new THREE.BoxGeometry(w, h, d);
export const tube = (rTop: number, rBottom: number, h: number, sides = 10): THREE.BufferGeometry => new THREE.CylinderGeometry(rTop, rBottom, h, sides);
export const cone = (r: number, h: number, sides = 10): THREE.BufferGeometry => new THREE.ConeGeometry(r, h, sides);
export const pill = (r: number, h: number): THREE.BufferGeometry => new THREE.CapsuleGeometry(r, h, 4, 12);

const steps = new THREE.DataTexture(new Uint8Array([120, 175, 225, 255]), 4, 1, THREE.RedFormat);
steps.minFilter = THREE.NearestFilter;
steps.magFilter = THREE.NearestFilter;
steps.needsUpdate = true;

/** The one material of everything painted by vertex. */
export const PAINTED = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: steps });

/** The same, lifted a little in the shade: the goose is the whitest thing in the park. */
export const FEATHERED = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: steps, emissive: 0x3a3a40 });

export function toon(color: number): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({ color, gradientMap: steps });
}

export function solid(parts: THREE.BufferGeometry[], material: THREE.MeshToonMaterial = PAINTED): THREE.Mesh {
  const mesh = new THREE.Mesh(join(parts), material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Closes on a target at the same pace whatever the frame rate. */
export const ease = (from: number, to: number, rate: number, dt: number): number => from + (to - from) * (1 - Math.exp(-rate * dt));

/** Turns an angle toward another the short way round. */
export function turnTo(from: number, to: number, rate: number, dt: number): number {
  const gap = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  return from + gap * (1 - Math.exp(-rate * dt));
}
