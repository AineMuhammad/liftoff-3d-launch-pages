# Credits

## 3D models, textures, images, fonts and icons

Everything visual in this kit is **self-made** for it. There are no downloaded models, textures, HDRIs, fonts or icon packs.

| Asset | Where | How it was made | License |
| --- | --- | --- | --- |
| Orbit Buds earbuds and charging case | `src/three/hardware/` | Built in code: bevelled stadium extrusions for the case, spheres and capsules for the buds, simple primitives for the internal components | Ships under this kit's license |
| Phone model | `src/three/phone/PhoneScene.tsx` | Rounded boxes and cylinders in code | Ships under this kit's license |
| Phone screen mockups | `src/three/phone/screen-painter.ts` | Drawn at runtime on a 2D canvas from the content file | Ships under this kit's license |
| Iridescent liquid form | `src/three/shapes/` | Self-written GLSL shader on a three.js sphere | Ships under this kit's license |
| 5×7 dot-matrix font | `src/three/typography/dot-font.ts` | Hand-drawn glyph grids | Ships under this kit's license |
| Studio lighting / reflections | `src/three/StudioLights.tsx` | drei `<Lightformer>` shapes rendered into an environment map at runtime (no HDR file) | Ships under this kit's license |
| Static renders (`public/renders/*.webp`) | `public/renders/` | Screenshots of the scenes above, made by `npm run renders` | Ships under this kit's license |
| UI icons | `src/components/ui/Icon.tsx` | Hand-written 24×24 SVG paths | Ships under this kit's license |
| Favicon | `src/app/icon.svg` | Hand-written SVG | Ships under this kit's license |
| Typeface | — | None shipped. Pages use the visitor's system font stack | — |

## Code libraries (runtime)

| Package | License | Source |
| --- | --- | --- |
| next | MIT | https://github.com/vercel/next.js |
| react, react-dom | MIT | https://github.com/facebook/react |
| three | MIT | https://github.com/mrdoob/three.js |
| @react-three/fiber | MIT | https://github.com/pmndrs/react-three-fiber |
| @react-three/drei | MIT | https://github.com/pmndrs/drei |
| zod | MIT | https://github.com/colinhacks/zod |
| tailwindcss | MIT | https://github.com/tailwindlabs/tailwindcss |
| GLSL simplex noise (Ashima Arts, Ian McEwan & Stefan Gustavson), embedded in `src/three/shapes/blob-shader.ts` | MIT | https://github.com/ashima/webgl-noise |
| gsap (ScrollTrigger) | GSAP Standard "No Charge" License, **not MIT** | https://gsap.com/standard-license |

GSAP is free for commercial use, including inside products you sell. Its license does not allow using it in a tool that competes with Webflow's visual animation builder. Read the license before you resell this kit. GSAP is used in exactly one file (`src/three/StageCanvas.tsx`) and can be swapped out; see DECISIONS.md.

## Dev tooling

Playwright, Vitest, ESLint, TypeScript, Lighthouse CI, serve and sharp are only used during development and CI. They are not shipped in the built site. Each one keeps its own open-source license (MIT or Apache-2.0).
