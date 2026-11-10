import { expect, test } from "@playwright/test";

test("counts down to the event start", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-03-16T13:57:30Z"));
  await page.goto("/event/");
  await expect(page.getByTestId("countdown-days")).toHaveText("02");
  await expect(page.getByTestId("countdown-hours")).toHaveText("02");
  await expect(page.getByTestId("countdown-minutes")).toHaveText("02");
  await expect(page.getByTestId("countdown-seconds")).toHaveText("30");
});

test("switches to the live state once the event starts", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-03-18T16:00:01Z"));
  await page.goto("/event/");
  await expect(page.getByTestId("countdown-live")).toHaveText("We're live — join the stream");
});
