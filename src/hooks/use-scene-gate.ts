import { useEffect, useState, type RefObject } from "react";
import { EARLY_INTERACTION_FLAG, INTERACTION_EVENTS, isRealInteraction } from "@/lib/early-interaction";


function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

function prefersSavingData() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

/**
 * Decides when to download the 3D chunk: after the visitor first interacts with the page *and* the stage is
 * near the viewport. Until then the static render is shown, which keeps the initial load (and Lighthouse) light.
 * Returns false for good when WebGL is missing or Data Saver is on.
 */
export function useSceneGate(target: RefObject<HTMLElement | null>, enabled: boolean) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const element = target.current;
    if (!enabled || open || !element) return;
    if (!supportsWebGL() || prefersSavingData()) return;

    let interacted = (window as Window & { [EARLY_INTERACTION_FLAG]?: boolean })[EARLY_INTERACTION_FLAG] === true;
    let near = false;
    const update = () => {
      if (interacted && near) setOpen(true);
    };
    const onInteract = (event: Event) => {
      if (!isRealInteraction(event)) return;
      interacted = true;
      removeListeners();
      update();
    };
    const removeListeners = () => INTERACTION_EVENTS.forEach((type) => window.removeEventListener(type, onInteract));
    INTERACTION_EVENTS.forEach((type) => window.addEventListener(type, onInteract, { passive: true }));

    const observer = new IntersectionObserver(
      ([entry]) => {
        near = Boolean(entry?.isIntersecting);
        update();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(element);

    return () => {
      removeListeners();
      observer.disconnect();
    };
  }, [target, enabled, open]);

  return enabled && open;
}
