"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { SceneConfig } from "@/content/schema";
import { posterSrc } from "@/content/templates";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useSceneGate } from "@/hooks/use-scene-gate";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

// three.js, R3F, drei and GSAP all live in this chunk and are only fetched when useSceneGate opens.
const StageCanvas = dynamic(() => import("@/three/StageCanvas"), { ssr: false });

type StageMode = "static" | "poster" | "loading" | "3d";

interface StageProps {
  slug: string;
  scene: SceneConfig;
  posterAlts: string[];
  activeStep: number;
  story: HTMLElement | null;
  countdownTarget?: string;
}

/** Mirrors what the browser picks from the poster's srcset/sizes, so preloads hit the same cache entry. */
const posterWidth = () => {
  const cssWidth = window.innerWidth * (window.innerWidth >= 768 ? 0.55 : 1);
  return cssWidth * window.devicePixelRatio > 640 ? 1080 : 640;
};

/**
 * The poster frame to show: it switches only once the requested render has downloaded, so the stage never
 * flashes empty between sections. The following frame is fetched in the background to make the next swap instant.
 */
function useLoadedPosterFrame(slug: string, wanted: number, count: number) {
  const [shown, setShown] = useState(wanted);
  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.onload = image.onerror = () => {
      if (!cancelled) setShown(wanted);
      // Not on first paint (frame 0), so the initial page weight stays within the Lighthouse budget.
      if (wanted > 0 && wanted + 1 < count) new Image().src = posterSrc(slug, wanted + 1, posterWidth());
    };
    image.src = posterSrc(slug, wanted, posterWidth());
    return () => {
      cancelled = true;
    };
  }, [slug, wanted, count]);
  return shown;
}

export function Stage({ slug, scene, posterAlts, activeStep, story, countdownTarget }: StageProps) {
  const box = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const wantsScene = useSceneGate(box, !reducedMotion && !failed);

  const mode: StageMode = reducedMotion || failed ? "static" : !wantsScene ? "poster" : ready ? "3d" : "loading";
  const frame = useLoadedPosterFrame(slug, Math.min(activeStep, posterAlts.length - 1), posterAlts.length);

  return (
    <div
      ref={box}
      data-testid="stage"
      data-stage-mode={mode}
      className="absolute inset-x-0 top-20 h-[46svh] md:inset-y-0 md:top-0 md:right-0 md:left-auto md:h-full md:w-[55%] [mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)]"
    >
      <div className="glow absolute inset-[8%] rounded-full" aria-hidden="true" />
      {mode !== "3d" && (
        // A plain <img>: posters are pre-sized WebP files and the site is a static export without an image optimiser.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={frame}
          data-testid="stage-poster"
          src={posterSrc(slug, frame, 1080)}
          srcSet={`${posterSrc(slug, frame, 640)} 640w, ${posterSrc(slug, frame, 1080)} 1080w`}
          sizes="(min-width: 768px) 55vw, 100vw"
          width={1080}
          height={1215}
          alt={posterAlts[frame] ?? ""}
          fetchPriority={frame === 0 ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 size-full object-contain"
        />
      )}
      {wantsScene && story && (
        <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
          <SceneErrorBoundary onError={() => setFailed(true)}>
            <StageCanvas story={story} scene={scene} activeStep={activeStep} countdownTarget={countdownTarget} onReady={() => setReady(true)} />
          </SceneErrorBoundary>
        </div>
      )}
      {mode === "3d" && <p className="sr-only">{posterAlts[frame]}</p>}
      {mode === "loading" && (
        <p role="status" className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-fg-muted shadow-[var(--shadow-soft)] backdrop-blur">
          <span className="size-3 animate-spin rounded-full border-2 border-fg-muted border-t-transparent" aria-hidden="true" />
          Loading 3D…
        </p>
      )}
    </div>
  );
}
