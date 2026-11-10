import { defineConfig, devices } from "@playwright/test";

const PORT = 3120;
export const TEST_WAITLIST_ENDPOINT = `http://localhost:${PORT}/__test/waitlist`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  timeout: 60_000,
  // Software WebGL in parallel workers makes hydration slow on busy machines and CI runners.
  expect: { timeout: 10_000 },
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    // Software WebGL so the 3D scenes render on CI machines without a GPU.
    launchOptions: { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] },
  },
  projects: [
    { name: "mobile", use: { ...devices["Desktop Chrome"], viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    // A separate build folder keeps the test endpoint out of the production export in ./out.
    command: `next build && serve .e2e-build --listen ${PORT} --no-port-switching`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
    env: { NEXT_DIST_DIR: ".e2e-build", NEXT_PUBLIC_WAITLIST_ENDPOINT: TEST_WAITLIST_ENDPOINT, NEXT_PUBLIC_SITE_URL: `http://localhost:${PORT}` },
  },
});
