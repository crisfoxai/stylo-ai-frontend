import { test, expect } from "@playwright/test";
import { gotoAuthenticated } from "./helpers/auth";

test.describe("Settings / Profile Page", () => {
  test("loads with user info and sections", async ({ page }) => {
    await gotoAuthenticated(page, "/settings");

    // Title
    await expect(page.locator("text=Configuración")).toBeVisible({ timeout: 10000 });

    // User card should show mock user data
    await expect(page.locator("text=Test User")).toBeVisible();
    await expect(page.locator("text=test@example.com")).toBeVisible();

    // Sections
    await expect(page.locator("text=Cuenta")).toBeVisible();
    await expect(page.locator("text=Mi Estilo")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Suscripción" })).toBeVisible();
    await expect(page.locator("text=App")).toBeVisible();

    await page.screenshot({
      path: `e2e/screenshots/settings-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("displays all settings items", async ({ page }) => {
    await gotoAuthenticated(page, "/settings");

    // Account section
    await expect(page.locator("text=Editar perfil")).toBeVisible();
    await expect(page.locator("text=Cambiar contraseña")).toBeVisible();
    await expect(page.locator("text=Notificaciones")).toBeVisible();

    // Style section
    await expect(page.locator("text=Editar preferencias de estilo")).toBeVisible();
    await expect(page.locator("text=Rehacer quiz de estilo")).toBeVisible();

    // Subscription section
    await expect(page.locator("text=Ver planes")).toBeVisible();
    await expect(page.locator("text=Gestionar suscripción")).toBeVisible();

    // App section
    await expect(page.locator("text=Idioma")).toBeVisible();
  });

  test("sign out button is visible", async ({ page }) => {
    await gotoAuthenticated(page, "/settings");

    await expect(page.locator("text=Cerrar sesión")).toBeVisible();
  });

  test("legal links are present", async ({ page }) => {
    await gotoAuthenticated(page, "/settings");

    await expect(page.locator('a[href="/legal/terms"]')).toBeVisible();
    await expect(page.locator('a[href="/legal/privacy"]')).toBeVisible();
  });

  test("Ver planes links to pricing", async ({ page }) => {
    await gotoAuthenticated(page, "/settings");

    const planesLink = page.locator('a[href="/pricing"]');
    await expect(planesLink).toBeVisible();
  });

  test("full page screenshot", async ({ page }) => {
    await gotoAuthenticated(page, "/settings");
    await page.waitForTimeout(500);

    await page.screenshot({
      path: `e2e/screenshots/settings-full-${test.info().project.name}.png`,
      fullPage: true,
    });
  });
});
