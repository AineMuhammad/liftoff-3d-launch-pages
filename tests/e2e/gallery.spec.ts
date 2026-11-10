import { expect, test } from "@playwright/test";
import { TEMPLATES, expectNoHorizontalOverflow } from "./helpers";

test("gallery links to every template", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const list = page.getByRole("region", { name: "Templates" });
  for (const template of TEMPLATES) {
    await expect(list.locator(`a[href="/${template.slug}/"]`)).toBeVisible();
  }
  await expectNoHorizontalOverflow(page);
  await list.locator('a[href="/saas/"]').click();
  await expect(page).toHaveURL(/\/saas\/$/, { timeout: 15_000 });
});

test("unknown pages show the 404 screen", async ({ page }) => {
  const response = await page.goto("/does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Back to all templates" }).click();
  await expect(page).toHaveURL(/\/$/);
});
