import * as THREE from 'three';

// Set to true and drop a model at /public/models/building.glb to swap the
// procedural scene for a glTF asset. The loader in components/3d/glb-swap.tsx
// is ready to use.
export const USE_GLB_MODEL = false;
export const GLB_MODEL_URL = '/models/building.glb';

// Total ScrollTrigger length in viewport heights for the walkthrough.
export const SCROLL_LENGTH_VH = 800;

export interface CamKey {
  pos: [number, number, number];
  look: [number, number, number];
}

// Camera path keypoints: gate -> driveway -> main door -> lobby -> corridor ->
// living room -> amenities -> terrace -> aerial reveal.
export const cameraKeys: CamKey[] = [
  { pos: [0, 2.2, 30], look: [0, 3, -10] },      // 0.00 approaching gate
  { pos: [0, 2.4, 19], look: [0, 3.5, -16] },    // 0.06 at the gate
  { pos: [1.5, 2.6, 6], look: [-2, 4, -22] },    // 0.14 on the driveway
  { pos: [2.5, 3, -8], look: [0, 5, -30] },      // 0.22 approaching main door
  { pos: [0, 3.2, -24], look: [0, 6, -46] },     // 0.30 through the door
  { pos: [0, 4, -36], look: [0, 8, -60] },       // 0.36 lobby centre
  { pos: [0, 3.4, -48], look: [6, 3, -70] },     // 0.42 corridor
  { pos: [8, 3.2, -62], look: [14, 3, -78] },    // 0.50 living room
  { pos: [15, 3.4, -74], look: [20, 4, -92] },   // 0.58 towards amenities
  { pos: [20, 3.2, -88], look: [22, 5, -104] },  // 0.64 pool
  { pos: [23, 4, -98], look: [24, 6, -112] },    // 0.72 gym/clubhouse
  { pos: [22, 8, -106], look: [22, 12, -120] },  // 0.78 rising to terrace
  { pos: [22, 14, -114], look: [22, 18, -126] }, // 0.84 sky terrace
  { pos: [10, 26, -70], look: [10, 22, -95] },   // 0.92 pulling out
  { pos: [-8, 40, -30], look: [10, 24, -92] },   // 1.00 aerial orbit
];

export const camCurve = new THREE.CatmullRomCurve3(
  cameraKeys.map((k) => new THREE.Vector3(...k.pos)),
  false,
  'catmullrom',
  0.4
);

export const lookCurve = new THREE.CatmullRomCurve3(
  cameraKeys.map((k) => new THREE.Vector3(...k.look)),
  false,
  'catmullrom',
  0.4
);

export function cameraAt(t: number) {
  const p = camCurve.getPointAt(THREE.MathUtils.clamp(t, 0, 1));
  const l = lookCurve.getPointAt(THREE.MathUtils.clamp(t, 0, 1));
  return { pos: p, look: l };
}

export const isLowPower = () =>
  typeof navigator !== 'undefined' &&
  (navigator.hardwareConcurrency ?? 8) <= 4;
