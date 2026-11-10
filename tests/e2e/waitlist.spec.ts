import { expect, test } from "@playwright/test";
import { TEST_WAITLIST_ENDPOINT } from "../../playwright.config";

test.describe("waitlist form", () => {
  test("validates the email before sending", async ({ page }) => {
    let calls = 0;
    await page.route(TEST_WAITLIST_ENDPOINT, (route) => {
      calls++;
      return route.fulfill({ status: 200, body: "{}" });
    });
    await page.goto("/hardware/#waitlist");
    const form = page.getByTestId("waitlist-form");
    await form.getByLabel("Email").fill("not-an-email");
    await form.getByRole("button", { name: "Join the waitlist" }).click();

    await expect(form.getByText("Enter a valid email address.")).toBeVisible();
    await expect(form.getByLabel("Email")).toBeFocused();
    await expect(form.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");
    expect(calls).toBe(0);
  });

  test("posts the signup as JSON and shows the success state", async ({ page }) => {
    let payload: unknown;
    await page.route(TEST_WAITLIST_ENDPOINT, async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ status: 201, contentType: "application/json", body: "{}" });
    });
    await page.goto("/saas/#waitlist");
    const form = page.getByTestId("waitlist-form");
    await form.getByLabel("Name (optional)").fill("Ada Lovelace");
    await form.getByLabel("Email").fill("ada@example.com");
    await form.getByRole("button", { name: "Request access" }).click();

    await expect(page.getByTestId("waitlist-success")).toContainText("Request received");
    expect(payload).toEqual({ email: "ada@example.com", name: "Ada Lovelace", template: "saas", page: "/saas/" });
  });

  test("shows a retryable error when the endpoint fails", async ({ page }) => {
    let attempts = 0;
    await page.route(TEST_WAITLIST_ENDPOINT, (route) => {
      attempts++;
      return attempts === 1 ? route.fulfill({ status: 500, body: "boom" }) : route.fulfill({ status: 200, body: "{}" });
    });
    await page.goto("/mobile-app/#waitlist");
    const form = page.getByTestId("waitlist-form");
    await form.getByLabel("Email").fill("sam@example.com");
    const submit = form.getByRole("button", { name: "Get early access" });
    await submit.click();

    await expect(page.getByTestId("waitlist-error")).toContainText("Something went wrong");
    await expect(form.getByLabel("Email")).toHaveValue("sam@example.com");

    await submit.click();
    await expect(page.getByTestId("waitlist-success")).toBeVisible();
  });
});
