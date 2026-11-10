export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

export const smoothstep = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};

/** A keyframe is [progress, value]. Keyframes must be sorted by progress. */
export type Keyframe = readonly [number, number];

/** Eased interpolation through keyframes; holds the first/last value outside their range. */
export function sampleKeyframes(keyframes: readonly Keyframe[], progress: number): number {
  const first = keyframes[0];
  const last = keyframes[keyframes.length - 1];
  if (!first || !last) throw new Error("sampleKeyframes needs at least one keyframe");
  if (progress <= first[0]) return first[1];
  if (progress >= last[0]) return last[1];
  for (let i = 1; i < keyframes.length; i++) {
    const [p1, v1] = keyframes[i]!;
    const [p0, v0] = keyframes[i - 1]!;
    if (progress <= p1) return lerp(v0, v1, smoothstep((progress - p0) / (p1 - p0)));
  }
  return last[1];
}

/** Scroll progress at which story frame `index` is centred. Frames are spread evenly over 0..1. */
export const frameProgress = (index: number, frameCount: number) => (frameCount <= 1 ? 0 : index / (frameCount - 1));

/** Distance a perspective camera needs so a width × height box fits the view with some margin. */
export function fitDistance(width: number, height: number, fovDegrees: number, aspect: number, margin = 1.15): number {
  const halfTan = Math.tan((fovDegrees * Math.PI) / 360);
  const forHeight = height / 2 / halfTan;
  const forWidth = width / 2 / (halfTan * aspect);
  return Math.max(forHeight, forWidth) * margin;
}
