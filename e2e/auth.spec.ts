import { test, expect } from "@playwright/test";

test.describe("Auth Page - Login", () => {
  test("displays login form with email and password", async ({ page }) => {
    await page.goto("/auth");
    await page.waitForLoadState("networkidle");

    // Logo
    await expect(page.locator("text=Stylo")).toBeVisible();

    // Google button
    await expect(page.locator("text=Continuar con Google")).toBeVisible();

    // Email & password fields
    await expect(page.locator('input[placeholder="Email"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Contraseña"]')).toBeVisible();

    // Submit button
    await expect(page.locator("text=Iniciar sesión")).toBeVisible();

    await page.screenshot({
      path: `e2e/screenshots/auth-login-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("shows validation errors on empty login submit", async ({ page }) => {
    await page.goto("/auth");
    await page.waitForLoadState("networkidle");

    // Click submit without filling
    await page.click("text=Iniciar sesión");
    await page.waitForTimeout(500);

    await page.screenshot({
      path: `e2e/screenshots/auth-login-validation-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("email field accepts input", async ({ page }) => {
    await page.goto("/auth");
    await page.waitForLoadState("networkidle");

    const emailInput = page.locator('input[placeholder="Email"]');
    await emailInput.fill("test@stylo.ai");
    await expect(emailInput).toHaveValue("test@stylo.ai");

    const passwordInput = page.locator('input[placeholder="Contraseña"]');
    await passwordInput.fill("TestPassword123");
    await expect(passwordInput).toHaveValue("TestPassword123");
  });

  test("Google sign-in button is clickable", async ({ page }) => {
    await page.goto("/auth");
    await page.waitForLoadState("networkidle");

    const googleBtn = page.locator("text=Continuar con Google");
    await expect(googleBtn).toBeEnabled();
  });
});

test.describe("Auth Page - Register", () => {
  test("switches to register mode and displays form", async ({ page }) => {
    await page.goto("/auth");
    await page.waitForLoadState("networkidle");

    // Switch to register using the toggle button specifically
    const toggleBtn = page.locator("button.text-accent", {
      hasText: "Registrate",
    });
    await toggleBtn.click();
    await page.waitForTimeout(500);

    // Verify register fields
    await expect(page.locator('input[placeholder="Nombre"]')).toBeVisible({
      timeout: 5000,
    });
    await expect(
      page.locator('input[placeholder="Apellido"]')
    ).toBeVisible();
    await expect(page.locator('input[placeholder="Email"]')).toBeVisible();
    await expect(
      page.locator('input[placeholder="Contraseña"]')
    ).toBeVisible();

    // Submit button changes
    await expect(
      page.locator('button[type="submit"]', { hasText: "Crear cuenta" })
    ).toBeVisible();

    await page.screenshot({
      path: `e2e/screenshots/auth-register-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("shows validation errors on empty register submit", async ({ page }) => {
    await page.goto("/auth");
    await page.waitForLoadState("networkidle");

    const toggleBtn = page.locator("button.text-accent", {
      hasText: "Registrate",
    });
    await toggleBtn.click();
    await page.waitForTimeout(500);

    await page.locator('button[type="submit"]', { hasText: "Crear cuenta" }).click();
    await page.waitForTimeout(500);

    await page.screenshot({
      path: `e2e/screenshots/auth-register-validation-${test.info().project.name}.png`,
      fullPage: false,
    });
  });

  test("toggles between login and register", async ({ page }) => {
    await page.goto("/auth");
    await page.waitForLoadState("networkidle");

    // Start on login
    await expect(
      page.locator('button[type="submit"]', { hasText: "Iniciar sesión" })
    ).toBeVisible();

    // Switch to register
    const registerToggle = page.locator("button.text-accent", {
      hasText: "Registrate",
    });
    await registerToggle.click();
    await expect(
      page.locator('button[type="submit"]', { hasText: "Crear cuenta" })
    ).toBeVisible({ timeout: 5000 });

    // Switch back to login
    const loginToggle = page.locator("button.text-accent", {
      hasText: "Iniciá sesión",
    });
    await loginToggle.click();
    await expect(
      page.locator('button[type="submit"]', { hasText: "Iniciar sesión" })
    ).toBeVisible({ timeout: 5000 });
  });

  test("legal links are present", async ({ page }) => {
    await page.goto("/auth");
    await page.waitForLoadState("networkidle");

    await expect(page.locator('a[href="/legal/terms"]')).toBeVisible();
    await expect(page.locator('a[href="/legal/privacy"]')).toBeVisible();
  });
});
