import { sampleKeyframes, type Keyframe } from "@/lib/scroll-math";

export type Vec3 = readonly [number, number, number];

// Story frames sit at progress 0, 1/3, 2/3 and 1: hero (lid ajar), design (lid open),
// inside (buds lifted, one exploded) and battery (buds hovering beside the open case).

/** How far the lid is open, 0..1. */
export const LID_KEYFRAMES: readonly Keyframe[] = [
  [0, 0.4],
  [0.3, 1],
  [1, 1],
];
/** How far the buds have risen out of the case, 0..1. */
export const LIFT_KEYFRAMES: readonly Keyframe[] = [
  [0, 0],
  [0.36, 0],
  [0.62, 1],
  [1, 1],
];
/** How far the right bud is pulled apart into components, 0..1. */
export const EXPLODE_KEYFRAMES: readonly Keyframe[] = [
  [0, 0],
  [0.42, 0],
  [0.67, 1],
  [0.9, 0],
  [1, 0],
];
/** Turntable angle of the whole product, radians. */
export const ROTATION_KEYFRAMES: readonly Keyframe[] = [
  [0, -0.45],
  [0.33, 0.3],
  [0.67, -0.15],
  [1, 0.5],
];

export const LID_OPEN_ANGLE = 1.95;

export function rigAt(progress: number) {
  return {
    lid: sampleKeyframes(LID_KEYFRAMES, progress),
    lift: sampleKeyframes(LIFT_KEYFRAMES, progress),
    explode: sampleKeyframes(EXPLODE_KEYFRAMES, progress),
    rotation: sampleKeyframes(ROTATION_KEYFRAMES, progress),
  };
}

export type BudPartId = "tip" | "driver" | "board" | "battery" | "stem";

/** Where each component of the exploded bud travels, relative to the bud, when fully exploded. */
export const BUD_PARTS: readonly { id: BudPartId; offset: Vec3; spin: Vec3 }[] = [
  { id: "tip", offset: [-0.6, 0.15, 0.25], spin: [0, 0, 0.6] },
  { id: "driver", offset: [0.05, 0.62, 0.15], spin: [0.9, 0, 0] },
  { id: "board", offset: [0.62, 0.42, 0.2], spin: [0.5, 0.6, 0] },
  { id: "battery", offset: [0.7, -0.15, 0.25], spin: [0.4, 0, 0.5] },
  { id: "stem", offset: [0.32, -0.68, 0.1], spin: [0, 0, -0.35] },
];

export function budPartPose(part: (typeof BUD_PARTS)[number], explode: number): { position: Vec3; rotation: Vec3 } {
  const [ox, oy, oz] = part.offset;
  const [sx, sy, sz] = part.spin;
  return { position: [ox * explode, oy * explode, oz * explode], rotation: [sx * explode, sy * explode, sz * explode] };
}

/** Framing box [width, height] and look-at height for the camera, blended by the rig state. */
export function framing(lift: number, explode: number) {
  return {
    width: 2.9 + lift * 0.6 + explode * 1.0,
    height: 1.7 + lift * 1.5 + explode * 0.4,
    targetY: lift * 0.55,
  };
}
