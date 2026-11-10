import type { RootState } from "@react-three/fiber";
import type { PerspectiveCamera } from "three";
import { fitDistance } from "@/lib/scroll-math";

interface FitOptions {
  margin?: number;
  /** Camera angle above the horizon, in radians. 0 looks straight on. */
  elevation?: number;
  /** Height of the point the camera looks at. */
  targetY?: number;
}

/** Places the camera so a width × height box stays in view at the canvas's current aspect. Call from useFrame. */
export function fitCamera(state: RootState, width: number, height: number, { margin, elevation = 0, targetY = 0 }: FitOptions = {}) {
  const camera = state.camera as PerspectiveCamera;
  const distance = fitDistance(width, height, camera.fov, state.size.width / Math.max(1, state.size.height), margin);
  camera.position.set(0, targetY + Math.sin(elevation) * distance, Math.cos(elevation) * distance);
  camera.lookAt(0, targetY, 0);
}
