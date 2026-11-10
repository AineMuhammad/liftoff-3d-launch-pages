"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { NeutralToneMapping } from "three";
import { pickRenderQuality } from "@/lib/render-quality";
import { HardwareScene } from "./hardware/HardwareScene";
import { readPalette } from "./palette";
import { PhoneScene } from "./phone/PhoneScene";
import { ShapesScene } from "./shapes/ShapesScene";
import { StudioLights } from "./StudioLights";
import type { SceneCanvasProps, ScenePalette, SceneProps } from "./types";
import { TypeScene } from "./typography/TypeScene";

function readDeviceQuality() {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return pickRenderQuality({
    devicePixelRatio: window.devicePixelRatio,
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
    coarsePointer: window.matchMedia("(pointer: coarse)").matches,
  });
}

/** Calls onReady once real frames have been drawn, so the poster can hand over without a blank flash. */
function ReadySignal({ onReady, frames }: { onReady?: () => void; frames: number }) {
  const count = useRef(0);
  useFrame(() => {
    count.current += 1;
    if (count.current === frames) onReady?.();
  });
  return null;
}

function SceneSwitch({ scene, countdownTarget, ...props }: SceneProps & Pick<SceneCanvasProps, "scene" | "countdownTarget">) {
  switch (scene.kind) {
    case "hardware":
      return <HardwareScene {...props} />;
    case "phone":
      return <PhoneScene {...props} screens={scene.screens} />;
    case "shapes":
      return <ShapesScene {...props} />;
    case "typography":
      return <TypeScene {...props} word={scene.word} countdownTarget={countdownTarget} />;
  }
}

export function SceneCanvas({ scene, progress, activeStep, countdownTarget, capture = false, onReady }: SceneCanvasProps) {
  const host = useRef<HTMLDivElement>(null);
  const [quality] = useState(readDeviceQuality);
  const [dpr, setDpr] = useState(capture ? 1 : quality.dpr[1]);
  const [palette, setPalette] = useState<ScenePalette | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    setPalette(readPalette(element));
    // Stop rendering while the stage is scrolled out of view; it is the biggest battery saver on phones.
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={host} className="absolute inset-0">
      {palette && (
        <Canvas
          dpr={dpr}
          frameloop={visible ? "always" : "never"}
          camera={{ fov: 35, position: [0, 0, 8], near: 0.1, far: 200 }}
          gl={{ antialias: quality.antialias || capture, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: capture, toneMapping: NeutralToneMapping }}
          aria-hidden="true"
        >
          {!capture && <PerformanceMonitor onDecline={() => setDpr(quality.dpr[0])} onIncline={() => setDpr(quality.dpr[1])} />}
          <StudioLights />
          <SceneSwitch scene={scene} countdownTarget={countdownTarget} progress={progress} activeStep={activeStep} palette={palette} capture={capture} />
          <ReadySignal onReady={onReady} frames={capture ? 12 : 2} />
        </Canvas>
      )}
    </div>
  );
}
