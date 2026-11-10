import { expect, test } from "@playwright/test";
import { TEMPLATES, interact, stage } from "./helpers";

test.use({ reducedMotion: "reduce" });

for (const template of TEMPLATES) {
  test(`${template.slug}: reduced motion keeps static renders and never loads 3D`, async ({ page, isMobile }) => {
    await page.goto(`/${template.slug}/`);
    await interact(page, isMobile);

    await expect(stage(page)).toHaveAttribute("data-stage-mode", "static");
    const poster = page.getByTestId("stage-poster");
    await expect(poster).toHaveAttribute("src", `/renders/${template.slug}-0-1080.webp`);

    // Each story section swaps in its own static render instead of animating.
    await page.locator("#story-1").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 1));
    await expect(poster).toHaveAttribute("src", `/renders/${template.slug}-1-1080.webp`);

    // Give a lazily loaded scene every chance to appear before asserting it didn't.
    await page.waitForTimeout(1500);
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(stage(page)).toHaveAttribute("data-stage-mode", "static");
  });
}
