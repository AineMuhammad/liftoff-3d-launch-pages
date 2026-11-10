import type { ScenePalette } from "./types";

const FALLBACK: ScenePalette = {
  primary: "#3451c7",
  secondary: "#7c8cff",
  tertiary: "#f2a65a",
  neutral: "#2a2e37",
  metal: "#c9ccd2",
};

/** Scene colours come from CSS variables so a rebrand in globals.css also recolours the 3D. */
export function readPalette(element: Element): ScenePalette {
  const style = getComputedStyle(element);
  const read = (name: keyof ScenePalette) => style.getPropertyValue(`--scene-${name}`).trim() || FALLBACK[name];
  return {
    primary: read("primary"),
    secondary: read("secondary"),
    tertiary: read("tertiary"),
    neutral: read("neutral"),
    metal: read("metal"),
  };
}
