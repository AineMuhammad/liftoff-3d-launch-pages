import { describe, expect, it } from "vitest";
import { EARLY_INTERACTION_FLAG, INTERACTION_EVENTS, earlyInteractionScript, isRealInteraction } from "./early-interaction";

/** Runs the inline script against a fake window and returns it with its registered listeners. */
function runScript() {
  const listeners = new Map<string, (event: Partial<PointerEvent>) => void>();
  const fakeWindow: Record<string, unknown> = {};
  const addEventListener = (type: string, listener: (event: Partial<PointerEvent>) => void) => listeners.set(type, listener);
  const removeEventListener = (type: string) => listeners.delete(type);
  new Function("window", "addEventListener", "removeEventListener", earlyInteractionScript)(fakeWindow, addEventListener, removeEventListener);
  return { fakeWindow, listeners };
}

describe("early interaction script", () => {
  it("listens for every interaction that unlocks the 3D", () => {
    const { listeners } = runScript();
    expect([...listeners.keys()].sort()).toEqual([...INTERACTION_EVENTS].sort());
  });

  it("sets the flag on the first interaction and stops listening", () => {
    const { fakeWindow, listeners } = runScript();
    expect(fakeWindow[EARLY_INTERACTION_FLAG]).toBeUndefined();
    listeners.get("wheel")!({ type: "wheel" });
    expect(fakeWindow[EARLY_INTERACTION_FLAG]).toBe(true);
    expect(listeners.size).toBe(0);
  });

  it("ignores the motionless pointermove browsers send on load", () => {
    const { fakeWindow, listeners } = runScript();
    listeners.get("pointermove")!({ type: "pointermove", movementX: 0, movementY: 0 });
    expect(fakeWindow[EARLY_INTERACTION_FLAG]).toBeUndefined();
    listeners.get("pointermove")!({ type: "pointermove", movementX: 4, movementY: 1 });
    expect(fakeWindow[EARLY_INTERACTION_FLAG]).toBe(true);
  });
});

describe("isRealInteraction", () => {
  it("accepts taps, wheels and keys, and only moving pointers", () => {
    expect(isRealInteraction(new Event("touchstart"))).toBe(true);
    expect(isRealInteraction(Object.assign(new Event("pointermove"), { movementX: 0, movementY: 0 }))).toBe(false);
    expect(isRealInteraction(Object.assign(new Event("pointermove"), { movementX: 0, movementY: 3 }))).toBe(true);
  });
});
