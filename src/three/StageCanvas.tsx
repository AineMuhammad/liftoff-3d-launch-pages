"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import { SceneCanvas } from "./SceneCanvas";
import type { ProgressSource, SceneCanvasProps } from "./types";

gsap.registerPlugin(ScrollTrigger);

export interface StageCanvasProps extends Omit<SceneCanvasProps, "progress" | "capture"> {
  /** The scroll story section whose scroll position drives the scene. */
  story: HTMLElement;
}

/** Entry point of the lazily loaded 3D chunk: binds GSAP ScrollTrigger to the story section and renders the scene. */
export default function StageCanvas({ story, ...props }: StageCanvasProps) {
  const [progress] = useState<ProgressSource>(() => ({ value: 0 }));

  useEffect(() => {
    // scrub smooths the value so the model glides instead of stepping with each wheel tick.
    const tween = gsap.to(progress, {
      value: 1,
      ease: "none",
      scrollTrigger: { trigger: story, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [story, progress]);

  return <SceneCanvas {...props} progress={progress} />;
}
