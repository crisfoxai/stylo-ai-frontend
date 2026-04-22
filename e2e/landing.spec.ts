import { test, expect } from "@playwright/test";

test.describe("Landing Page", () => {
  test("loads and displays hero section", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Verify Navbar
    await expect(page.locator("nav").first()).toBeVisible();

    // Verify Hero section exists
    await expect(page.locator("main")).toBeVisible({ timeout: 10000 });

    // Screenshot
    await page.screenshot({
      path: `e2e/screenshots/landing-hero-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("displays Features section", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Scroll to features
    await page.locator("text=¿Cómo funciona").scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(500);

    await page.screenshot({
      path: `e2e/screenshots/landing-features-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("displays Pricing section", async ({ page }) => {
    await page.goto("/pricing");
    await page.waitForLoadState("networkidle");

    // Pricing page loads
    await expect(page.locator("main")).toBeVisible({ timeout: 10000 });

    await page.screenshot({
      path: `e2e/screenshots/pricing-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("displays FAQ section", async ({ page }) => {
    await page.goto("/faq");
    await page.waitForLoadState("networkidle");

    await page.screenshot({
      path: `e2e/screenshots/faq-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("full page screenshot", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);

    await page.screenshot({
      path: `e2e/screenshots/landing-full-${test.info().project.name}.png`,
      fullPage: true,
    });
  });
});
