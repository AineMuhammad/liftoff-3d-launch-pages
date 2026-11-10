/**
 * Events that show a real visitor is engaging. Plain "scroll" is left out on purpose: browsers fire it on their own
 * during load (scroll restoration, mobile toolbars), while a real scroll always starts with touch, wheel or a key.
 */
export const INTERACTION_EVENTS = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown"] as const;

/**
 * Browsers send a "pointermove" with no movement when the page loads or reflows under a resting cursor.
 * Only a pointer that actually moved counts as the visitor engaging.
 */
export function isRealInteraction(event: Event) {
  if (event.type !== "pointermove") return true;
  const pointer = event as PointerEvent;
  return pointer.movementX !== 0 || pointer.movementY !== 0;
}

/** Set by the inline script in the root layout when the visitor interacts before React has hydrated. */
export const EARLY_INTERACTION_FLAG = "__liftoffInteracted";

/**
 * Runs before hydration, so an interaction during page load (common on slow phones) is not lost.
 * Kept as a tiny string because it is inlined into every page.
 */
export const earlyInteractionScript = `(function(){var e=${JSON.stringify(INTERACTION_EVENTS)};function f(v){if(v.type==="pointermove"&&!v.movementX&&!v.movementY)return;window.${EARLY_INTERACTION_FLAG}=true;e.forEach(function(t){removeEventListener(t,f,true)})}e.forEach(function(t){addEventListener(t,f,{capture:true,passive:true})})})();`;
