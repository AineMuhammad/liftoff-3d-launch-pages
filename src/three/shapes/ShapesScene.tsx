import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, ShaderMaterial, SphereGeometry, Vector3, type Group, type Mesh } from "three";
import { clamp, lerp, sampleKeyframes, type Keyframe } from "@/lib/scroll-math";
import { fitCamera } from "../fit-camera";
import type { ScenePalette, SceneProps } from "../types";
import { usePagePointer } from "../use-page-pointer";
import { blobFragmentShader, blobVertexShader } from "./blob-shader";

// Scroll choreography for the three story frames (progress 0, 0.5 and 1).
const AMPLITUDE: readonly Keyframe[] = [
  [0, 0.11],
  [0.5, 0.16],
  [1, 0.13],
];
const FREQUENCY: readonly Keyframe[] = [
  [0, 0.8],
  [0.5, 1.0],
  [1, 0.9],
];
const TWIST: readonly Keyframe[] = [
  [0, 0.15],
  [0.5, 0.5],
  [1, 1.2],
];
const SPREAD: readonly Keyframe[] = [
  [0, 0],
  [0.5, 0.6],
  [1, 1],
];
const POSTER_TIME = 2.4;

interface BlobSpec {
  radius: number;
  seed: number;
  /** Orbit around the main form; the main form has none. */
  orbit?: { radius: number; speed: number; phase: number; tilt: number };
}

const BLOBS: BlobSpec[] = [
  { radius: 1, seed: 0 },
  { radius: 0.24, seed: 11.3, orbit: { radius: 1.55, speed: 0.35, phase: 0.6, tilt: 0.35 } },
  { radius: 0.15, seed: 23.7, orbit: { radius: 1.75, speed: -0.28, phase: 3.4, tilt: -0.5 } },
];

function createMaterial(palette: ScenePalette, seed: number) {
  return new ShaderMaterial({
    vertexShader: blobVertexShader,
    fragmentShader: blobFragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uAmplitude: { value: 0.17 },
      uFrequency: { value: 1 },
      uTwist: { value: 0 },
      uBulge: { value: 0 },
      uPointer: { value: new Vector3(0, 0, 1) },
      uSeed: { value: seed },
      uIridescence: { value: 0.55 },
      uColorA: { value: new Color(palette.primary) },
      uColorB: { value: new Color(palette.secondary) },
      uColorC: { value: new Color(palette.tertiary) },
    },
  });
}

export function ShapesScene({ progress, palette, capture }: SceneProps) {
  const group = useRef<Group>(null);
  const meshes = useRef<(Mesh | null)[]>([]);
  const motion = useRef({ last: progress.value, energy: 0, bulge: 0 });
  const pointer = usePagePointer();
  const geometry = useMemo(() => ({ main: new SphereGeometry(1, 160, 160), small: new SphereGeometry(1, 64, 64) }), []);
  const materials = useMemo(() => BLOBS.map((blob) => createMaterial(palette, blob.seed)), [palette]);
  const pointerDir = useMemo(() => new Vector3(), []);

  useEffect(
    () => () => {
      geometry.main.dispose();
      geometry.small.dispose();
      materials.forEach((material) => material.dispose());
    },
    [geometry, materials],
  );

  useFrame((state, delta) => {
    const p = progress.value;
    const time = capture ? POSTER_TIME : state.clock.elapsedTime;

    // Scroll speed stirs the surface; it calms down once scrolling stops.
    const velocity = Math.abs(p - motion.current.last) / Math.max(delta, 1e-3);
    motion.current.last = p;
    motion.current.energy = lerp(motion.current.energy, clamp(velocity * 1.5, 0, 1), 0.04);
    motion.current.bulge = lerp(motion.current.bulge, !capture && pointer.current.active ? 0.22 : 0, 0.06);

    const spread = sampleKeyframes(SPREAD, p);
    BLOBS.forEach((blob, i) => {
      const mesh = meshes.current[i];
      const material = materials[i];
      if (!mesh || !material) return;
      const uniforms = material.uniforms;
      uniforms.uTime!.value = time + blob.seed;
      // Droplets stay nearly round; only the main form really flows.
      uniforms.uAmplitude!.value = (sampleKeyframes(AMPLITUDE, p) + motion.current.energy * 0.05) * (blob.orbit ? 0.35 : 1);
      uniforms.uFrequency!.value = sampleKeyframes(FREQUENCY, p);
      uniforms.uTwist!.value = sampleKeyframes(TWIST, p) * (blob.orbit ? 0.4 : 1);
      uniforms.uBulge!.value = blob.orbit ? 0 : motion.current.bulge;

      if (blob.orbit) {
        const angle = blob.orbit.phase + time * blob.orbit.speed + p * 2;
        const radius = blob.orbit.radius + spread * 0.45;
        mesh.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.3) * 0.35 + blob.orbit.tilt * Math.sin(angle) * radius * 0.5, Math.sin(angle) * radius * 0.6);
      } else {
        mesh.rotation.y = p * 1.8 + time * 0.08;
        mesh.rotation.x = Math.sin(time * 0.2) * 0.15;
        // Cursor direction in the blob's own space, so the bulge stays under the pointer as it spins.
        pointerDir.set(pointer.current.x, pointer.current.y, 0.9).normalize().applyQuaternion(mesh.quaternion.clone().invert());
        (uniforms.uPointer!.value as Vector3).copy(pointerDir);
      }
    });

    if (group.current) {
      group.current.rotation.x = lerp(group.current.rotation.x, capture ? 0 : -pointer.current.y * 0.12, 0.06);
      group.current.rotation.y = lerp(group.current.rotation.y, capture ? 0 : pointer.current.x * 0.18, 0.06);
    }
    fitCamera(state, 4.1 + spread * 0.6, 3.5, { margin: 1.08 });
  });

  return (
    <group ref={group}>
      {BLOBS.map((blob, i) => (
        <mesh key={blob.seed} ref={(node) => void (meshes.current[i] = node)} geometry={blob.orbit ? geometry.small : geometry.main} material={materials[i]} scale={blob.radius} />
      ))}
    </group>
  );
}
