import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display hero section', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /build your perfect resume/i })).toBeVisible();
    await expect(page.getByText(/create ats-friendly resumes/i)).toBeVisible();
  });

  test('should display features section', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText(/ai-powered/i)).toBeVisible();
    await expect(page.getByText(/ats optimized/i)).toBeVisible();
    await expect(page.getByText(/multi-language/i)).toBeVisible();
  });

  test('should have navigation links', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: /privacy policy/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /terms of service/i })).toBeVisible();
  });

  test('navigation links should work', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /privacy policy/i }).click();
    await expect(page).toHaveURL('/privacy');
    await expect(page.getByRole('heading', { name: /privacy policy/i })).toBeVisible();
  });
});
