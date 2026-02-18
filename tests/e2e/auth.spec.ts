import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should redirect unauthenticated users to sign in', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/auth\/signin/);
  });

  test('should show sign in page with Google button', async ({ page }) => {
    await page.goto('/auth/signin');
    await expect(page.getByRole('heading', { name: /sign in/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in with google/i })).toBeVisible();
  });

  test('home page should have get started button', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: /get started/i })).toBeVisible();
  });

  // Note: Full OAuth flow requires actual Google credentials
  // This is better tested manually or with a test OAuth provider
});
