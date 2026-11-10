import { describe, expect, it } from "vitest";
import { frameProgress } from "@/lib/scroll-math";
import { BUD_PARTS, budPartPose, framing, rigAt } from "./rig";

const frame = (i: number) => rigAt(frameProgress(i, 4));

describe("earbuds rig", () => {
  it("starts with the lid ajar and the buds inside", () => {
    expect(frame(0).lid).toBeGreaterThan(0.2);
    expect(frame(0).lid).toBeLessThan(0.6);
    expect(frame(0)).toMatchObject({ lift: 0, explode: 0 });
  });

  it("opens the lid for the design frame while the buds stay seated", () => {
    expect(frame(1).lid).toBe(1);
    expect(frame(1).lift).toBe(0);
  });

  it("lifts the buds and explodes one on the inside frame", () => {
    expect(frame(2).lift).toBeCloseTo(1, 1);
    expect(frame(2).explode).toBeCloseTo(1, 1);
  });

  it("reassembles the bud for the battery frame", () => {
    expect(frame(3)).toMatchObject({ lid: 1, lift: 1, explode: 0 });
  });

  it("keeps every component at the bud's centre until it explodes", () => {
    for (const part of BUD_PARTS) {
      expect(budPartPose(part, 0).position.every((v) => v === 0)).toBe(true);
      expect(budPartPose(part, 1).position).toEqual(part.offset);
    }
  });

  it("sends every component somewhere different", () => {
    const spots = BUD_PARTS.map((part) => part.offset.join(","));
    expect(new Set(spots).size).toBe(spots.length);
  });

  it("widens the camera framing as the product opens up", () => {
    const closed = framing(0, 0);
    const open = framing(1, 1);
    expect(open.width).toBeGreaterThan(closed.width);
    expect(open.height).toBeGreaterThan(closed.height);
  });
});
