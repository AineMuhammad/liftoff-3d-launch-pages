import { expect, type Page } from "@playwright/test";

export const TEMPLATES = [
  { slug: "hardware", heading: "Silence, on demand.", frames: 4 },
  { slug: "mobile-app", heading: "Money, without the stress.", frames: 4 },
  { slug: "saas", heading: "Answers from your product data, in seconds.", frames: 3 },
  { slug: "event", heading: "Ignite 2027", frames: 3 },
] as const;

/** Collects console errors and uncaught exceptions so a test can assert the page ran cleanly. */
export function trackPageErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

/** Something a real visitor does first: move the pointer and scroll with the wheel. This is what unlocks the 3D chunk. */
export async function interact(page: Page, isMobile = false) {
  if (isMobile) {
    await page.touchscreen.tap(200, 120);
  } else {
    await page.mouse.move(200, 300);
    await page.mouse.wheel(0, 40);
  }
}

export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

export const stage = (page: Page) => page.getByTestId("stage");
