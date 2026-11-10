import { useEffect, useRef } from "react";

/**
 * Cursor position over the whole window, normalised to -1..1 (y up). The canvas sits under page content, so R3F's
 * own pointer never updates. `active` turns true once the pointer has moved, so scenes can ignore the initial 0,0.
 */
export function usePagePointer() {
  const pointer = useRef({ x: 0, y: 0, active: false });
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
      pointer.current.active = event.pointerType === "mouse";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}
