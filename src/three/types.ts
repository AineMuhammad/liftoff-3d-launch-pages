import type { SceneConfig } from "@/content/schema";

/** Mutable scroll progress (0..1). GSAP writes it; scenes read it every frame without re-rendering React. */
export interface ProgressSource {
  value: number;
}

export interface ScenePalette {
  primary: string;
  secondary: string;
  tertiary: string;
  neutral: string;
  metal: string;
}

export interface SceneProps {
  progress: ProgressSource;
  activeStep: number;
  palette: ScenePalette;
  /** Capture mode renders a still frame for the static poster images: no idle motion, no live data. */
  capture: boolean;
}

export interface SceneCanvasProps {
  scene: SceneConfig;
  progress: ProgressSource;
  activeStep: number;
  countdownTarget?: string;
  capture?: boolean;
  onReady?: () => void;
}
