import { test, expect } from "@playwright/test";
import { gotoAuthenticated } from "./helpers/auth";

test.describe("Favorites Page", () => {
  test("loads with filter badges", async ({ page }) => {
    await gotoAuthenticated(page, "/favorites");

    // Title
    await expect(page.locator("text=Favoritos").first()).toBeVisible({ timeout: 10000 });

    // Filter badges
    await expect(page.locator("text=Todos")).toBeVisible();
    await expect(page.locator("text=Esta semana")).toBeVisible();
    await expect(page.locator("text=Trabajo")).toBeVisible();
    await expect(page.locator("text=Eventos")).toBeVisible();

    await page.screenshot({
      path: `e2e/screenshots/favorites-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("displays empty state with CTA to discover outfits", async ({ page }) => {
    await gotoAuthenticated(page, "/favorites");

    await expect(page.locator("text=Sin favoritos aún")).toBeVisible();
    await expect(page.locator("text=Descubrir outfits")).toBeVisible();
  });

  test("CTA links to recommendations", async ({ page }) => {
    await gotoAuthenticated(page, "/favorites");

    const ctaLink = page.locator('a[href="/recommendations"]');
    await expect(ctaLink).toBeVisible();
    await ctaLink.click();
    await page.waitForURL("**/recommendations");
    expect(page.url()).toContain("/recommendations");
  });
});
