import { test, expect } from "@playwright/test";
import { gotoAuthenticated } from "./helpers/auth";

test.describe("Wardrobe Page (Upload Prendas)", () => {
  test("loads wardrobe with search and filters", async ({ page }) => {
    await gotoAuthenticated(page, "/wardrobe");

    // Title
    await expect(page.locator("text=Mi Guardarropa")).toBeVisible({ timeout: 10000 });

    // Scan button (use first button with "Escanear")
    await expect(page.locator("button", { hasText: "Escanear" }).first()).toBeVisible();

    // Search input
    await expect(page.locator('input[placeholder="Buscá una prenda..."]')).toBeVisible();

    // Category filters
    await expect(page.locator("text=Todas")).toBeVisible();
    await expect(page.locator("text=Tops")).toBeVisible();
    await expect(page.locator("text=Bottoms")).toBeVisible();
    await expect(page.locator("text=Zapatos")).toBeVisible();
    await expect(page.locator("text=Accesorios")).toBeVisible();
    await expect(page.locator("text=Abrigos")).toBeVisible();

    await page.screenshot({
      path: `e2e/screenshots/wardrobe-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("search input works", async ({ page }) => {
    await gotoAuthenticated(page, "/wardrobe");

    const searchInput = page.locator('input[placeholder="Buscá una prenda..."]');
    await searchInput.fill("remera azul");
    await expect(searchInput).toHaveValue("remera azul");
  });

  test("category filter badges are clickable", async ({ page }) => {
    await gotoAuthenticated(page, "/wardrobe");

    // Click Tops filter
    await page.click("text=Tops");
    await page.waitForTimeout(300);

    // Click Zapatos filter
    await page.click("text=Zapatos");
    await page.waitForTimeout(300);

    await page.screenshot({
      path: `e2e/screenshots/wardrobe-filtered-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("displays empty state with CTA", async ({ page }) => {
    await gotoAuthenticated(page, "/wardrobe");

    await expect(page.locator("text=¡Empezá a escanear!")).toBeVisible();
    await expect(page.locator("text=Escanear primera prenda")).toBeVisible();
    await expect(page.locator("text=0 prendas")).toBeVisible();
  });

  test("scan button is clickable", async ({ page }) => {
    await gotoAuthenticated(page, "/wardrobe");

    // The top Escanear button
    const scanButton = page.locator("button", { hasText: "Escanear" }).first();
    await expect(scanButton).toBeEnabled();
  });
});
