// Renders every story frame of every template to WebP posters in public/renders.
// Posters are the static fallback for reduced motion, the pre-3D placeholder and the Open Graph image.
// Usage: npm run renders [-- <slug> ...]   (starts `next dev` on CAPTURE_PORT, default 3125)
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const PORT = Number(process.env.CAPTURE_PORT ?? 3125);
const ORIGIN = `http://localhost:${PORT}`;
const OUT_DIR = path.resolve("public/renders");
const SIZE = { width: 1080, height: 1215 };
const WIDTHS = [1080, 640];
// Frame counts per template (hero + story steps). Keep in sync with the content files.
const TEMPLATES = { hardware: 4, "mobile-app": 4, saas: 3, event: 3 };
const only = process.argv.slice(2);
const selected = Object.entries(TEMPLATES).filter(([slug]) => only.length === 0 || only.includes(slug));

/** `url` is a function so the target can switch to an already-running dev server while we wait. */
async function waitForServer(url, timeoutMs = 90_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const response = await fetch(url());
      if (response.status < 500) return;
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Dev server did not start at ${url()}`);
}

// Next allows one dev server per project. If one is already running, reuse it instead of failing.
let origin = ORIGIN;
const server = spawn("npx", ["next", "dev", "--port", String(PORT)], { stdio: ["ignore", "pipe", "pipe"], env: { ...process.env } });
let log = "";
const onOutput = (chunk) => {
  log += chunk;
  process.stdout.write(chunk);
  const existing = log.match(/already running[\s\S]*?Local:\s+(http:\/\/\S+)/);
  if (existing) origin = existing[1];
};
server.stdout.on("data", onOutput);
server.stderr.on("data", onOutput);
const stop = () => server.kill("SIGTERM");
process.on("exit", stop);

try {
  await waitForServer(() => `${origin}/capture/`);
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: SIZE, deviceScaleFactor: 1 });
  for (const [slug, frames] of selected) {
    for (let frame = 0; frame < frames; frame++) {
      await page.goto(`${origin}/capture/?template=${slug}&frame=${frame}`);
      await page.locator('[data-capture-ready="true"]').waitFor({ timeout: 60_000 });
      const png = await page.screenshot({ omitBackground: true });
      for (const width of WIDTHS) {
        const file = path.join(OUT_DIR, `${slug}-${frame}-${width}.webp`);
        await sharp(png).resize({ width }).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(file);
        console.log("wrote", path.relative(process.cwd(), file));
      }
    }
  }
  await browser.close();
} finally {
  stop();
}
