import { test, expect } from '@playwright/test';

test('redirect to login when unauthenticated', async ({ page }) => {
  await page.goto('/wardrobe');
  await expect(page).toHaveURL(/\/login/);
});

test('login page renders', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: /Stylo AI/i })).toBeVisible();
  await expect(page.getByText(/Continuar con Google/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Iniciar sesión/i })).toBeVisible();
});
