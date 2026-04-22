import { test, expect } from "@playwright/test";
import { gotoAuthenticated } from "./helpers/auth";

test.describe("Recommendations Page", () => {
  test("loads with mood and event selectors", async ({ page }) => {
    await gotoAuthenticated(page, "/recommendations");

    // Title
    await expect(page.locator("text=Recomendaciones")).toBeVisible({ timeout: 10000 });

    // Weather info
    await expect(page.locator("text=22°C")).toBeVisible();

    // Mood badges
    await expect(page.locator("text=Casual")).toBeVisible();
    await expect(page.locator("text=Formal")).toBeVisible();
    await expect(page.locator("text=Atrevido")).toBeVisible();
    await expect(page.locator("text=Relajado")).toBeVisible();
    await expect(page.locator("text=Energético")).toBeVisible();

    // Event badges
    await expect(page.locator("text=Trabajo")).toBeVisible();
    await expect(page.locator("text=Cita")).toBeVisible();
    await expect(page.locator("text=Brunch")).toBeVisible();
    await expect(page.locator("text=Gym")).toBeVisible();
    await expect(page.locator("text=Fiesta")).toBeVisible();

    await page.screenshot({
      path: `e2e/screenshots/recommendations-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("generate outfit button is present and clickable", async ({ page }) => {
    await gotoAuthenticated(page, "/recommendations");

    const generateBtn = page.locator("button", { hasText: "Generar outfit" });
    await expect(generateBtn).toBeVisible();
    await expect(generateBtn).toBeEnabled();
  });

  test("displays empty recommendations state", async ({ page }) => {
    await gotoAuthenticated(page, "/recommendations");

    await expect(page.locator("text=Generá tu primer outfit")).toBeVisible();
  });

  test("mood and event badges have hover interaction", async ({ page }) => {
    await gotoAuthenticated(page, "/recommendations");

    // Click a mood badge
    await page.click("text=Casual");
    await page.waitForTimeout(200);

    // Click an event badge
    await page.click("text=Cita");
    await page.waitForTimeout(200);

    await page.screenshot({
      path: `e2e/screenshots/recommendations-selected-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("full page screenshot", async ({ page }) => {
    await gotoAuthenticated(page, "/recommendations");
    await page.waitForTimeout(500);

    await page.screenshot({
      path: `e2e/screenshots/recommendations-full-${test.info().project.name}.png`,
      fullPage: true,
    });
  });
});
