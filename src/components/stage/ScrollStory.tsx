"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { SceneConfig } from "@/content/schema";
import { Stage } from "./Stage";

interface ScrollStoryProps {
  slug: string;
  scene: SceneConfig;
  posterAlts: string[];
  countdownTarget?: string;
  /** Hero first, then one node per story step. Each becomes a full-height frame over the sticky stage. */
  frames: ReactNode[];
}

/**
 * The scroll-driven part of every template: a sticky 3D stage with copy frames scrolling over it.
 * The section's scroll position drives the scene; the frame crossing the middle of the viewport is the active step.
 */
export function ScrollStory({ slug, scene, posterAlts, countdownTarget, frames }: ScrollStoryProps) {
  const [story, setStory] = useState<HTMLElement | null>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveStep(Number((entry.target as HTMLElement).dataset.frame));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    frameRefs.current.forEach((frame) => frame && observer.observe(frame));
    return () => observer.disconnect();
  }, [frames.length]);

  return (
    <section ref={setStory} aria-label="Product story" className="relative">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="dot-grid absolute inset-0" aria-hidden="true" />
        <Stage slug={slug} scene={scene} posterAlts={posterAlts} activeStep={activeStep} story={story} countdownTarget={countdownTarget} />
        {frames.length > 1 && (
          <ol aria-hidden="true" className="absolute top-1/2 left-6 hidden -translate-y-1/2 flex-col gap-2 xl:flex">
            {frames.map((_, index) => (
              <li key={index} className={`w-1 rounded-full transition-all duration-500 ${index === activeStep ? "bg-brand-gradient h-10" : "h-4 bg-border-strong"}`} />
            ))}
          </ol>
        )}
      </div>
      <div className="relative -mt-[100svh]">
        {frames.map((frame, index) => (
          <div
            key={index}
            id={index === 0 ? "top" : `story-${index}`}
            data-frame={index}
            data-active={index === activeStep}
            ref={(node) => void (frameRefs.current[index] = node)}
            className="mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-4 pt-[calc(46svh+5rem)] pb-6 sm:px-6 md:justify-center md:pt-24 md:pb-20"
          >
            <div
              className={`rounded-3xl border border-border/70 bg-surface/80 p-6 shadow-[var(--shadow-lifted)] backdrop-blur-xl md:w-[44%] ${
                index === 0 ? "md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none" : "md:p-8 lg:w-[40%]"
              }`}
            >
              {frame}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
