import { describe, expect, it } from "vitest";
import { clamp, fitDistance, frameProgress, sampleKeyframes, smoothstep } from "./scroll-math";

describe("clamp and smoothstep", () => {
  it("clamps to the range", () => {
    expect(clamp(-1)).toBe(0);
    expect(clamp(2)).toBe(1);
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("eases between 0 and 1", () => {
    expect(smoothstep(0)).toBe(0);
    expect(smoothstep(0.5)).toBe(0.5);
    expect(smoothstep(1)).toBe(1);
    expect(smoothstep(0.25)).toBeLessThan(0.25);
  });
});

describe("sampleKeyframes", () => {
  const frames = [
    [0, 0],
    [0.5, 1],
    [1, 0.5],
  ] as const;

  it("holds the end values outside the keyframe range", () => {
    expect(sampleKeyframes(frames, -0.2)).toBe(0);
    expect(sampleKeyframes(frames, 1.5)).toBe(0.5);
  });

  it("hits keyframe values exactly", () => {
    expect(sampleKeyframes(frames, 0.5)).toBe(1);
  });

  it("eases between keyframes", () => {
    expect(sampleKeyframes(frames, 0.25)).toBeCloseTo(0.5);
    expect(sampleKeyframes(frames, 0.75)).toBeCloseTo(0.75);
  });

  it("rejects an empty keyframe list", () => {
    expect(() => sampleKeyframes([], 0.5)).toThrow();
  });
});

describe("frameProgress", () => {
  it("spreads frames evenly over the scroll range", () => {
    expect([0, 1, 2, 3].map((i) => frameProgress(i, 4))).toEqual([0, 1 / 3, 2 / 3, 1]);
  });

  it("returns 0 for a single frame", () => {
    expect(frameProgress(0, 1)).toBe(0);
  });
});

describe("fitDistance", () => {
  it("backs off further for taller content", () => {
    expect(fitDistance(1, 4, 35, 1)).toBeGreaterThan(fitDistance(1, 2, 35, 1));
  });

  it("is width-bound on narrow viewports", () => {
    const wide = fitDistance(4, 2, 35, 2);
    const narrow = fitDistance(4, 2, 35, 0.5);
    expect(narrow).toBeGreaterThan(wide);
  });

  it("fits the height exactly at margin 1", () => {
    const distance = fitDistance(0, 2, 90, 1, 1);
    expect(distance).toBeCloseTo(1);
  });
});
