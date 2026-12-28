import { test, expect } from '@playwright/test';
import { mockProducts } from './fixtures/products';

test('toggles theme and preserves it during navigation', async ({ page }) => {
  await page.route('**/products', async (route) => {
    await route.fulfill({
      status: 200,
      json: mockProducts,
    });
  });

  await page.goto('/');

  const layout = page.locator('main');

  await expect(layout).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to Dark' }).click();
  await expect(layout).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('link', { name: 'Catalog' }).click();

  await expect(layout).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to Light' }).click();
  await expect(layout).toHaveAttribute('data-theme', 'light');
});
