export interface DeviceHints {
  devicePixelRatio: number;
  hardwareConcurrency?: number;
  deviceMemory?: number;
  coarsePointer: boolean;
}

export interface RenderQuality {
  /** [min, max] device pixel ratio for the canvas; the performance monitor moves within it. */
  dpr: [number, number];
  antialias: boolean;
}

/**
 * Mid-range phones are fill-rate bound, so pixel ratio is the main lever.
 * Touch devices with few cores or little memory start at 1x.
 */
export function pickRenderQuality(hints: DeviceHints): RenderQuality {
  const native = Math.max(1, hints.devicePixelRatio || 1);
  const lowEnd = (hints.hardwareConcurrency ?? 8) <= 4 || (hints.deviceMemory ?? 8) <= 4;
  if (hints.coarsePointer) {
    const max = lowEnd ? 1 : Math.min(native, 1.5);
    return { dpr: [1, max], antialias: false };
  }
  return { dpr: [1, Math.min(native, 2)], antialias: !lowEnd };
}
