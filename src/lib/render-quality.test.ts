import { describe, expect, it } from "vitest";
import { pickRenderQuality } from "./render-quality";

describe("pickRenderQuality", () => {
  it("caps mid-range phones at 1.5x without MSAA", () => {
    expect(pickRenderQuality({ devicePixelRatio: 3, hardwareConcurrency: 8, deviceMemory: 6, coarsePointer: true })).toEqual({ dpr: [1, 1.5], antialias: false });
  });

  it("keeps low-end phones at 1x", () => {
    expect(pickRenderQuality({ devicePixelRatio: 2.75, hardwareConcurrency: 4, coarsePointer: true })).toEqual({ dpr: [1, 1], antialias: false });
  });

  it("lets desktops go up to 2x with antialiasing", () => {
    expect(pickRenderQuality({ devicePixelRatio: 2, hardwareConcurrency: 12, coarsePointer: false })).toEqual({ dpr: [1, 2], antialias: true });
  });

  it("never goes below 1x", () => {
    expect(pickRenderQuality({ devicePixelRatio: 0, coarsePointer: false }).dpr[1]).toBe(1);
  });
});
