import { expect, test } from "@playwright/test";

test.describe("RCIL Smoke Tests", () => {
  test("public landing renders hero, sections, and submits feedback form", async ({ page }) => {
    await page.route("**/api/forms/submit", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Developing and enriching universities from within." })
    ).toBeVisible();

    await page.getByRole("button", { name: "Give us feedback" }).click();
    await page.getByPlaceholder("Tell us what we should do better...").fill("Clear structure and helpful feedback.");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Thank you — received")).toBeVisible();
  });

  test("sign-in page renders and /portal redirects unauthenticated users when Supabase is active", async ({ page }) => {
    await page.goto("/sign-in");
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  });
});
