import { expect, test } from "@playwright/test";
import { TEMPLATES, expectNoHorizontalOverflow, interact, stage, trackPageErrors } from "./helpers";

for (const template of TEMPLATES) {
  test.describe(`${template.slug} template`, () => {
    test("renders every section with the static render first", async ({ page }) => {
      const errors = trackPageErrors(page);
      await page.goto(`/${template.slug}/`);

      await expect(page.getByRole("heading", { level: 1, name: template.heading })).toBeVisible();
      // Nothing 3D is fetched until the visitor interacts, so the first paint is the static render.
      await expect(stage(page)).toHaveAttribute("data-stage-mode", "poster");
      await expect(page.getByTestId("stage-poster")).toBeVisible();
      await expect(page.locator("canvas")).toHaveCount(0);

      for (const id of ["features", "testimonials", "pricing", "faq", "waitlist"]) {
        await expect(page.locator(`#${id}`)).toBeAttached();
      }
      await page.locator("#faq").scrollIntoViewIfNeeded();
      const firstQuestion = page.locator("#faq summary").first();
      await firstQuestion.click();
      await expect(page.locator("#faq details").first()).toHaveAttribute("open", "");

      await expect(page.getByRole("contentinfo")).toBeVisible();
      await expectNoHorizontalOverflow(page);
      expect(errors).toEqual([]);
    });

    test("loads the 3D scene after interaction and follows the scroll story", async ({ page, isMobile }) => {
      const errors = trackPageErrors(page);
      await page.goto(`/${template.slug}/`);
      await interact(page, isMobile);

      await expect(stage(page)).toHaveAttribute("data-stage-mode", "3d", { timeout: 30_000 });
      await expect(page.locator("canvas")).toBeVisible();

      const last = template.frames - 1;
      await page.locator(`#story-${last}`).scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, 1));
      await expect(page.locator(`#story-${last}`)).toHaveAttribute("data-active", "true");
      expect(errors).toEqual([]);
    });
  });
}

test("mobile menu opens and links to sections", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The disclosure menu only shows below the md breakpoint");
  await page.goto("/saas/");
  await page.locator("summary", { hasText: "Menu" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Pricing" }).click();
  await expect(page).toHaveURL(/#pricing$/);
  await expect(menu).toBeHidden();
});
