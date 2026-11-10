# Decisions

Choices made where the brief left room, or where the brief and the general kit standards pulled in different directions.

## Scope and stack

- **No database, no Drizzle, no Postgres.** The brief says "No database" and "static export friendly", which overrides the standard Postgres + Drizzle stack. So there is no Postgres service in CI, no migrations and no Neon setup. The waitlist form POSTs to an endpoint you configure.
- **No seed script.** With no database there is nothing to seed. The four content files (`src/content/*.ts`) are the demo data: realistic copy, pricing, FAQs and clearly-placeholder testimonials.
- **Static export (`output: "export"`, `trailingSlash: true`).** `next build` writes plain files to `out/`. Folder-style URLs (`/saas/index.html`) work on Vercel, Netlify, S3, GitHub Pages or nginx with no rewrite rules.
- **Next.js 16.4, React 19.3, Tailwind 4.3, TypeScript 6.0.** TypeScript 7 (the native port) is the newest release, but typescript-eslint doesn't support it yet, so the kit stays on 6.0.
- **ESLint 9, not 10.** `eslint-config-next` pulls in `eslint-plugin-react`, which doesn't support ESLint 10 yet.

## 3D and scrolling

- **GSAP ScrollTrigger rather than drei `ScrollControls`.** ScrollControls replaces the page's native scroll with its own scroll container and wants your HTML rendered inside the canvas. That hurts accessibility, anchor links, find-in-page and Lighthouse, and it makes the reduced-motion fallback harder. ScrollTrigger reads the real document scroll, and `scrub: 0.6` smooths it.
  - GSAP uses its own free license, not MIT (see CREDITS.md). It is only used in `src/three/StageCanvas.tsx`. To drop it, replace the `gsap.to(...)` call with a scroll listener that writes `progress.value` from the story section's `getBoundingClientRect()`.
- **One shared layout for all four templates.** Each template has a sticky 3D stage with full-height copy frames scrolling over it (hero first, then the story steps). Scroll progress drives the scene continuously. The frame crossing the middle of the viewport is the "active step", which drives discrete changes like phone screens and poster swaps.
- **When the 3D loads.** The 3D chunk (three.js, R3F, drei, GSAP: about 320 KB gzipped) is fetched only after the visitor's first interaction (pointer move, touch, scroll, wheel or key) *and* only when the stage is near the viewport. Until then the visitor sees a static render of the same scene from the same camera, so the handover is a seamless crossfade. This keeps the initial load at about 165 KB of JS and keeps Lighthouse mobile performance at 94–100. A visitor who never interacts just sees the static render.
- **What counts as "interaction".** Pointer moves that actually move, taps, wheel and keys. Plain `scroll` events and the motionless `pointermove` browsers send under a resting cursor are ignored, because both fire on their own during page load and would download the 3D for visitors (and Lighthouse) who haven't engaged. A tiny inline script in the root layout records the first real interaction before React hydrates, so an early tap on a slow phone isn't lost.
- **Rendering budget.** Decorative glows are plain radial gradients (no `filter: blur`), only the header uses `backdrop-filter`, and sections below the fold use `content-visibility: auto`. Together these roughly halved layout and paint work on a throttled phone.
- **Static renders are generated, not hand-made.** `npm run renders` starts `next dev`, opens a dev-only `/capture/` page (`page.dev.tsx`, which never ships in the export) and screenshots each story frame to transparent WebP at 1080 and 640 px. Re-run it after changing scene colours or content that affects the scene. `npm run renders -- event` re-renders just one template.
- **Reduced motion.** With `prefers-reduced-motion: reduce` the 3D chunk is never requested. The stage swaps between per-section static renders, smooth scrolling is turned off and CSS transitions are cut to near zero. The same static path is used when WebGL is missing, when the Data Saver header is on, or when the scene throws an error (via an error boundary).
- **Hardware scene: earbuds and charging case.** You picked this concept. The pebble-shaped case is a stadium outline extruded with deep rounded bevels; its vertices are welded so the glaze shades as one smooth surface. Lid and base are separate parts so the hinge and seam read as real. Scroll opens the lid (it starts ajar so the hero shows the buds), lifts the buds out, explodes the right bud into ear tip, driver, chip board, battery and stem, then reassembles it. The buds scale up as they leave the case so their detail reads on phones. A contact shadow grounds the product.
- **SaaS scene: iridescent liquid form.** You picked this concept. It is a custom shader rather than a stock material, so it gets an exact look on every GPU and needs no environment map. Smooth simplex noise displaces a high-resolution sphere, normals are rebuilt in the vertex shader, and the fragment shader mixes a brand gradient with a thin-film rainbow, gloss and studio-style reflections. Scroll increases twist and flow, scroll speed briefly stirs the surface, the form swells toward the cursor, and two small droplets orbit it. The noise function is MIT-licensed third-party code (see CREDITS.md).
- **Lighting:** all scenes use the Khronos PBR Neutral tone mapper (`NeutralToneMapping`), which keeps product whites and brand colours true. The studio environment has an overhead softbox, two strip lights for edge highlights and a rim ring.
- **Mid-range phones.** Touch devices render at up to 1.5× pixel ratio, or 1× when they have ≤4 cores or ≤4 GB RAM, with MSAA off. drei's `PerformanceMonitor` drops to 1× if frame rate sags. The render loop stops when the stage scrolls out of view. There are no real-time shadows, no post-processing and no downloaded HDRs; the scenes use simple geometry with an environment map built once from light shapes.
- **Scene colours come from CSS variables** (`--scene-primary` and so on), so a rebrand in `globals.css` recolours the live 3D too. Posters need a re-render.
- **Event typography is a self-made 5×7 dot-matrix font** made of instanced rounded cubes, so no font file or font license is needed. Words are limited to 10 characters from `A–Z 0–9 space : ! -` (checked by the content schema). The text countdown stays on the page as the accessible version. The 3D clock is decorative (`aria-hidden`), and posters leave the clock out so they never show a stale time.

## Waitlist

- **Endpoint is set at build time** via `NEXT_PUBLIC_WAITLIST_ENDPOINT` (a static site has no server). The body is JSON: `{ email, name?, template, page }`, validated client-side with zod. `waitlistSchema` is exported from `src/lib/waitlist.ts` so your endpoint can validate with the exact same schema; you should validate again on the server.
- **Demo mode** when the variable is empty: the form simulates success and says so, so a fresh clone works without any service.
- **Spam:** an invisible honeypot field. Filled-in submissions get a fake success and are never sent.
- **Errors:** non-2xx responses, network failures and a 10 s timeout each show a specific, retryable message, and the typed email is kept.

## Content, UX, accessibility

- **One content file per template**, typed by a zod schema (`src/content/schema.ts`). Unit tests parse every file against it, check that in-page links point at real sections, check that testimonial names are clearly placeholders, and check that a static render exists for every story frame.
- **Empty states:** emptying `features.items`, `testimonials.items`, `pricing.plans` or `faq.items` removes that section cleanly. Loading state: a "Loading 3D…" pill over the poster while the chunk downloads. Error states: waitlist errors, an app-level `error.tsx`, a 404 page, and WebGL failure falls back to the static render.
- **Visual system:** a floating pill header with a CSS scroll-timeline progress bar; a two-colour accent gradient per template used for buttons, badges and glows; a faint dot-grid texture and soft glow behind the 3D; section headings set as a title-left, supporting-copy-right row to keep vertical space tight; a bento features grid whose lead card reuses the template's most dramatic static render; a featured testimonial; two-column FAQ and call to action. There are no scroll-reveal animations on content: they left sections blank mid-scroll and cost nothing to drop.
- **Poster swaps:** while visitors see static renders, the stage keeps the previous image until the next section's render has downloaded, then preloads the one after. It does not preload anything on first paint, so the initial page weight is unchanged.
- **Themes:** each content file picks `light`, `dark` or `system`. The event template is dark, the other three follow the OS setting.
- **System font stack.** It downloads nothing, has no license questions and doesn't shift layout.
- **FAQ uses `<details>`**, and so does the mobile menu, so both work before JavaScript loads.

## Testing

- **E2E builds into `.e2e-build/`** (via `NEXT_DIST_DIR`) with a test-only waitlist URL that Playwright intercepts, so test settings never leak into the production `out/` folder.
- **WebGL in CI** uses SwiftShader (software rendering), so the "3D loads after interaction" tests run on GitHub's GPU-less runners.
- **Lighthouse CI** runs 3 mobile runs per template against the production export. It asserts performance ≥ 0.85 (median), accessibility ≥ 0.95, LCP ≤ 3 s, TBT ≤ 300 ms, CLS ≤ 0.05, and a resource budget: ≤ 250 KB script, ≤ 200 KB images, ≤ 500 KB total, no third-party requests. Lighthouse measures the initial load; the deferred 3D chunk is deliberately outside that window.

## Housekeeping

- `AGENTS.md` is written by `next dev` itself (Next 16 adds it for AI coding assistants). It's harmless; keep or delete it.
- `npm audit` reports advisories only in dev tooling (`@lhci/cli` and ESLint plugin dependencies). `npm audit --omit=dev` is clean.
