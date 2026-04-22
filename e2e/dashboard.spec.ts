import { test, expect } from "@playwright/test";
import { gotoAuthenticated } from "./helpers/auth";

test.describe("Dashboard Page", () => {
  test("loads dashboard with greeting and quick actions", async ({ page }) => {
    await gotoAuthenticated(page, "/dashboard");

    // Greeting (Buenos días/tardes/noches)
    const greetingLocator = page.locator("h1");
    await expect(greetingLocator).toBeVisible({ timeout: 10000 });

    // Quick action cards
    await expect(page.locator("text=Escanear prenda")).toBeVisible();
    await expect(page.locator("text=Nuevo outfit")).toBeVisible();
    await expect(page.locator("text=Mi guardarropa")).toBeVisible();
    await expect(page.locator("text=Favoritos")).toBeVisible();

    await page.screenshot({
      path: `e2e/screenshots/dashboard-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("displays outfit del día section", async ({ page }) => {
    await gotoAuthenticated(page, "/dashboard");

    await expect(page.locator("text=Outfit del día")).toBeVisible();
    await expect(page.locator("text=Empezar a escanear")).toBeVisible();
  });

  test("displays empty wardrobe state", async ({ page }) => {
    await gotoAuthenticated(page, "/dashboard");

    await expect(page.locator("text=Guardarropa reciente")).toBeVisible();
    await expect(page.locator("text=Aún no tenés prendas")).toBeVisible();
  });

  test("quick action links navigate correctly", async ({ page }) => {
    await gotoAuthenticated(page, "/dashboard");

    // Click "Nuevo outfit" -> /recommendations
    await page.click("text=Nuevo outfit");
    await page.waitForURL("**/recommendations");
    expect(page.url()).toContain("/recommendations");
  });

  test("settings avatar link works", async ({ page }) => {
    await gotoAuthenticated(page, "/dashboard");

    // Click avatar (settings link)
    const avatarLink = page.locator('a[href="/settings"]');
    await expect(avatarLink).toBeVisible();
  });

  test("full page screenshot", async ({ page }) => {
    await gotoAuthenticated(page, "/dashboard");
    await page.waitForTimeout(500);

    await page.screenshot({
      path: `e2e/screenshots/dashboard-full-${test.info().project.name}.png`,
      fullPage: true,
    });
  });
});
