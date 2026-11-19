# Liftoff: 3D launch landing pages

Liftoff is a starter kit of four product-launch landing pages with scroll-driven 3D: wireless earbuds whose case opens and whose parts explode apart, a mobile app on a 3D phone whose screen changes with every section, a SaaS page with an iridescent liquid form that ripples with scroll and swells toward the cursor, and an event page with 3D dot-matrix typography and a live countdown. Each template is driven by a single content file. The 3D loads only after the visitor interacts, so pages score in the mid-to-high 90s on Lighthouse mobile, and visitors who prefer reduced motion get crisp static renders instead. The output is a plain static site with no database and no server. Swap the copy, set your waitlist endpoint and deploy.

## Screenshots

<!-- Add screenshots here: one per template at desktop and mobile width. `public/renders/*-0-1080.webp` make good thumbnails. -->

| Hardware | Mobile app | SaaS | Event |
| --- | --- | --- | --- |
| _screenshot_ | _screenshot_ | _screenshot_ | _screenshot_ |

## Features

- **Four templates.** Hardware (rotate + explode), mobile app (3D phone, per-section screens), SaaS (shapes reacting to scroll and cursor), and event countdown (3D typography).
- **Scroll-driven 3D.** Built with React Three Fiber, drei and GSAP ScrollTrigger on native page scroll, so anchors, find-in-page and the keyboard all still work.
- **Fast by default.** The 3D chunk is lazy-loaded after first interaction, and only when the stage is near the viewport. Initial JS is about 165 KB, and Lighthouse mobile performance runs at 94–100, with accessibility, best practices and SEO at 100.
- **Smooth on mid-range phones.** Pixel-ratio caps, adaptive quality through drei `PerformanceMonitor`, and rendering pauses when the stage is off-screen.
- **Reduced-motion fallback.** Per-section static renders, generated from the same scenes with `npm run renders`. The same fallback covers missing WebGL, Data Saver and scene errors.
- **One content file per template.** Hero, story steps, features, testimonials (clearly placeholder), pricing, FAQ, call to action and footer, all validated by a zod schema in unit tests.
- **Waitlist form.** POSTs JSON to a configurable endpoint, with client-side validation, honeypot spam protection, loading/success/error states, and a demo mode when no endpoint is set.
- **Static export.** `next build` produces `out/`, which you can host anywhere.
- **Accessible.** Skip link, labelled fields, visible focus, `<details>` FAQ and mobile menu that work without JS, and contrast checked in light and dark.
- **Rebrand with CSS variables.** UI colours and 3D scene colours both live in `src/app/globals.css`.
- **Tests and CI.** Vitest unit tests, Playwright smoke tests at 375 px and 1440 px, a reduced-motion test, and a Lighthouse CI budget, all wired into GitHub Actions.
- **Only self-made assets.** No downloaded models, textures, HDRs, fonts or icons (see [CREDITS.md](./CREDITS.md)).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, `output: "export"`) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4, with design tokens as CSS variables |
| 3D | three.js, React Three Fiber 9, drei 10 |
| Scroll | GSAP ScrollTrigger |
| Validation | zod 4 |
| Tests | Vitest, Playwright, Lighthouse CI |
| Hosting | Vercel, or any static host |

## Quickstart

Requires Node.js 20.9+ (24 recommended).

```bash
git clone <your-repo-url> liftoff && cd liftoff
npm install
cp .env.example .env.local        # optional: set NEXT_PUBLIC_WAITLIST_ENDPOINT
npm run dev                       # http://localhost:3000
```

Production build and preview:

```bash
npm run build                     # static site in ./out
npm start                         # serves ./out on http://localhost:3000
```

Checks:

```bash
npm run lint && npm run typecheck && npm test
npx playwright install chromium   # first time only
npm run test:e2e                  # builds into .e2e-build and runs mobile + desktop
npm run build && npm run lighthouse
```

## Environment variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_WAITLIST_ENDPOINT` | No | empty, which means demo mode | URL the waitlist form POSTs JSON to: `{ email, name?, template, page }`. Works with Formspree, Basin, a serverless function or your own API. Baked in at build time. |
| `NEXT_PUBLIC_SITE_URL` | No | `http://localhost:3000` | Public origin with no trailing slash. Used for canonical URLs, Open Graph images, `sitemap.xml` and `robots.txt`. |

There are no secrets: both values are public and end up in the browser bundle.

## Deploy to Vercel

1. Push the repo to GitHub, then in Vercel choose **Add New → Project** and import it.
2. Vercel detects Next.js. Keep the defaults, since `output: "export"` is read from `next.config.ts`.
3. Under **Environment Variables**, add `NEXT_PUBLIC_WAITLIST_ENDPOINT` and `NEXT_PUBLIC_SITE_URL` (for example `https://launch.example.com`).
4. Deploy. Each push to `main` redeploys. Change an env var? Redeploy, because the values are baked in at build time.

Any other static host works too: run `npm run build` and upload `out/`.

### Receiving waitlist signups

The form sends `POST <endpoint>` with `Content-Type: application/json`. Any 2xx response counts as success; anything else shows a retryable error. Your endpoint must allow CORS from your site's origin. To validate on the server with the same rules, import `waitlistSchema` from `src/lib/waitlist.ts`.

## Project structure

```
src/
  app/
    page.tsx                 Template gallery
    hardware/ mobile-app/ saas/ event/   One route per template (3 lines each)
    capture/page.dev.tsx     Dev-only page that `npm run renders` screenshots
    globals.css              Design tokens (UI + 3D colours), Tailwind theme
    error.tsx not-found.tsx sitemap.ts robots.ts
  content/
    hardware.ts mobile-app.ts saas.ts event.ts   ← all copy lives here
    schema.ts                zod schema + types for content files
    templates.ts             Registry used by the gallery and sitemap
  components/
    landing/                 Header, hero/step copy, sections, waitlist form, footer
    stage/                   ScrollStory (sticky stage + frames), Stage (poster ↔ 3D)
    ui/                      Icon set, button link
  hooks/                     Reduced-motion and "when to load 3D" hooks
  lib/                       Waitlist submit, countdown, scroll maths, render quality
  three/
    StageCanvas.tsx          Lazy 3D entry: GSAP ScrollTrigger → scene progress
    SceneCanvas.tsx          R3F canvas, quality, pause off-screen, scene switch
    hardware/ phone/ shapes/ typography/   One folder per scene
public/renders/              Static renders (posters, reduced motion, OG images)
scripts/capture-renders.mjs  Regenerates public/renders
tests/e2e/                   Playwright specs
lighthouserc.json            Lighthouse CI budget
```

## Customizing

**Copy.** Edit `src/content/<template>.ts`. TypeScript and `npm test` will tell you if something doesn't match the schema. Story frames are the hero plus each entry in `story.steps`. `story.posterAlts` needs one entry per frame, and so does `screens` for the phone. Other things the content file controls:
- `highlights`: up to 4 key numbers shown under the hero buttons.
- `story.steps[].points`: up to 4 short spec bullets on each story card.
- `cta.points`: up to 4 reassurances beside the waitlist form.

Leave any of these arrays empty to hide them.

**Brand colours.** Edit the variables in `src/app/globals.css`: the `:root` and dark blocks for the neutral palette, and the `[data-template="…"]` blocks for each template's `--accent` / `--accent-2` gradient pair and `--scene-*` colours. Buttons, badges, glows and the logo mark all use the accent gradient. The logo mark (`src/components/ui/BrandMark.tsx`) is a placeholder initial; swap it for your SVG. Then run `npm run renders` so the static posters match.

**Theme.** Set `theme` in the content file to `"light"`, `"dark"` or `"system"`.

**Phone screens.** Each entry in `story.scene.screens` picks a layout (`home`, `stats`, `goals`, `social`), a title, headline, accent colour and 2–5 items. Drawing code lives in `src/three/phone/screen-painter.ts` if you want new layouts.

**Event.** Set `hero.countdown.startsAt` (ISO 8601 with a timezone) and `story.scene.word`, which can be up to 10 characters of `A–Z 0–9 : ! -` and space.

**Hardware model.** The case, earbuds and bud components are modelled in `src/three/hardware/HardwareScene.tsx`. The choreography is data in `src/three/hardware/rig.ts`: when the lid opens, when the buds lift out, when one bud explodes, and where each component travels (`BUD_PARTS`). To use your own CC0 or self-made GLB, load it with drei's `useGLTF` and drive its named nodes from `rigAt()` and `budPartPose()` instead of the procedural meshes.

**SaaS form.** The liquid form is a custom shader in `src/three/shapes/blob-shader.ts`, driven from `ShapesScene.tsx`. Its colours come from `--scene-primary`, `--scene-secondary` and `--scene-tertiary`. The `AMPLITUDE`, `FREQUENCY` and `TWIST` keyframes control how much it flows at each story frame, and `uIridescence` controls how strong the rainbow film is.

**Scroll choreography.** Each scene samples keyframes against scroll progress, e.g. `LID_KEYFRAMES`, `LIFT_KEYFRAMES` and `EXPLODE_KEYFRAMES` in `rig.ts`, `TWIST` in `ShapesScene.tsx` and `WAVE/SCATTER_KEYFRAMES` in `TypeScene.tsx`. A keyframe is `[progress, value]`, and frame *i* of *n* is centred at progress `i / (n − 1)`.

**Add or remove a section.** Section order is in `src/components/landing/LandingPage.tsx`. Emptying a section's items array hides it.

**Add a template.** Copy a content file, give it a new `slug`, add it to `src/content/templates.ts`, add a three-line `src/app/<slug>/page.tsx`, add its frame count to `scripts/capture-renders.mjs`, then run `npm run renders`.

**Static renders.** Run `npm run renders` for everything, or `npm run renders -- saas` for a single template. It starts its own dev server on port 3125.

## License

Commercial license — see [LICENSE.md](LICENSE.md). Not for redistribution or resale as source code. Third-party licenses are listed in [CREDITS.md](./CREDITS.md).
