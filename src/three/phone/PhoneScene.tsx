import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, SRGBColorSpace, type Group, type MeshBasicMaterial } from "three";
import type { PhoneScreen } from "@/content/schema";
import { clamp } from "@/lib/scroll-math";
import type { SceneProps } from "../types";
import { fitCamera } from "../fit-camera";
import { usePagePointer } from "../use-page-pointer";
import { SCREEN_HEIGHT, SCREEN_WIDTH, paintScreen } from "./screen-painter";

const BODY: [number, number, number] = [1, 2.05, 0.11];
const SCREEN = [0.92, 0.92 * (SCREEN_HEIGHT / SCREEN_WIDTH)] as const;
const FADE_SECONDS = 0.35;

function useScreenTextures(screens: PhoneScreen[]) {
  const textures = useMemo(
    () =>
      screens.map((screen) => {
        const canvas = document.createElement("canvas");
        canvas.width = SCREEN_WIDTH;
        canvas.height = SCREEN_HEIGHT;
        const ctx = canvas.getContext("2d");
        if (ctx) paintScreen(ctx, screen);
        const texture = new CanvasTexture(canvas);
        texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = 4;
        return texture;
      }),
    [screens],
  );
  useEffect(() => () => textures.forEach((texture) => texture.dispose()), [textures]);
  return textures;
}

export function PhoneScene({ progress, activeStep, palette, capture, screens }: SceneProps & { screens: PhoneScreen[] }) {
  const phone = useRef<Group>(null);
  const back = useRef<MeshBasicMaterial>(null);
  const front = useRef<MeshBasicMaterial>(null);
  const pointer = usePagePointer();
  const textures = useScreenTextures(screens);
  const fade = useRef({ from: activeStep, to: activeStep, t: 1 });

  useEffect(() => {
    const state = fade.current;
    if (state.to === activeStep) return;
    // Start a crossfade from whatever is showing now to the new section's screen.
    state.from = state.t < 0.5 ? state.from : state.to;
    state.to = activeStep;
    state.t = capture ? 1 : 0;
  }, [activeStep, capture]);

  useFrame((state, delta) => {
    const f = fade.current;
    f.t = clamp(f.t + delta / FADE_SECONDS);
    if (back.current && front.current) {
      // Both materials are created with a map, so swapping textures never forces a shader recompile.
      back.current.map = textures[f.from] ?? back.current.map;
      front.current.map = textures[f.to] ?? front.current.map;
      front.current.opacity = f.t;
    }
    const p = progress.value;
    const sections = Math.max(1, screens.length - 1);
    if (phone.current) {
      const swing = Math.sin(p * Math.PI * sections) * 0.45;
      const idle = capture ? 0 : Math.sin(state.clock.elapsedTime * 0.8) * 0.03;
      phone.current.rotation.y = -0.35 + swing + (capture ? 0 : pointer.current.x * 0.2);
      phone.current.rotation.x = 0.08 + (capture ? 0 : -pointer.current.y * 0.1);
      phone.current.rotation.z = -0.05 + swing * 0.08;
      phone.current.position.y = idle;
    }
    fitCamera(state, 1.5, 2.3);
  });

  return (
    <group ref={phone}>
      <RoundedBox args={BODY} radius={0.12} smoothness={4}>
        <meshPhysicalMaterial color={palette.neutral} metalness={0.6} roughness={0.32} clearcoat={0.6} />
      </RoundedBox>
      <mesh position={[0, 0, BODY[2] / 2 + 0.001]}>
        <planeGeometry args={SCREEN} />
        <meshBasicMaterial ref={back} map={textures[0]} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, BODY[2] / 2 + 0.002]}>
        <planeGeometry args={SCREEN} />
        <meshBasicMaterial ref={front} map={textures[0]} transparent toneMapped={false} />
      </mesh>
      <group position={[0.22, 0.78, -BODY[2] / 2 - 0.02]}>
        <RoundedBox args={[0.42, 0.42, 0.04]} radius={0.08} smoothness={3}>
          <meshPhysicalMaterial color={palette.neutral} metalness={0.7} roughness={0.25} />
        </RoundedBox>
        {(
          [
            [-0.09, 0.09],
            [0.09, -0.09],
          ] as const
        ).map(([x, y], index) => (
          <mesh key={index} position={[x, y, -0.03]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.07, 0.07, 0.04, 32]} />
            <meshStandardMaterial color="#0c0d10" metalness={0.9} roughness={0.1} />
          </mesh>
        ))}
      </group>
      {[0.45, 0.2].map((y) => (
        <mesh key={y} position={[BODY[0] / 2 + 0.008, y, 0]}>
          <boxGeometry args={[0.02, 0.18, 0.04]} />
          <meshStandardMaterial color={palette.metal} metalness={1} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}
