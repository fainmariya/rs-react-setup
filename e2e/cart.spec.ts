import { test, expect } from '@playwright/test';
import { mockProducts } from './fixtures/products';

test.beforeEach(async ({ page }) => {
  await page.route('**/products', async (route) => {
    await route.fulfill({
      status: 200,
      json: mockProducts,
    });
  });

  await page.goto('/catalog');
});
test('adds product to cart', async ({ page }) => {
  const product = page.getByRole('article').filter({
    hasText: 'Test Backpack',
  });

  await product
    .getByRole('button', {
      name: 'Add to Cart',
    })
    .click();
  await page.getByRole('button', { name: 'Open Cart' }).click();
  const cart = page.locator('section').filter({
    hasText: 'Total price:',
  });
  await expect(cart.getByRole('img', { name: 'Test Backpack' })).toBeVisible();
});
test('updates cart quantity', async ({ page }) => {
  const product = page.getByRole('article').filter({
    hasText: 'Test Backpack',
  });

  await product
    .getByRole('button', {
      name: 'Add to Cart',
    })
    .click();

  await page
    .getByRole('button', {
      name: 'Open Cart',
    })
    .click();

  const cart = page.locator('section').filter({
    hasText: 'Total price:',
  });
  await cart.getByRole('button', { name: 'Add to Cart' }).click();
  await expect(cart.getByText('Total items: 2', { exact: true })).toBeVisible();

  await expect(cart.getByText('Total price: $40.00', { exact: true })).toBeVisible();
});
test('preserves cart during navigation', async ({ page }) => {
  const product = page.getByRole('article').filter({
    hasText: 'Test Backpack',
  });

  await product
    .getByRole('button', {
      name: 'Add to Cart',
    })
    .click();

  await page
    .getByRole('button', {
      name: 'Open Cart',
    })
    .click();
  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page.getByRole('heading', { name: 'Welcome to MiniShop' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close', exact: true })).not.toBeVisible();
  await page.getByRole('button', { name: 'Open Cart' }).click();

  await expect(page.getByText('Total items: 1', { exact: true })).toBeVisible();

  await expect(page.getByText('Total price: $20.00', { exact: true })).toBeVisible();
});
test('persists cart after reload', async ({ page }) => {
  const product = page.getByRole('article').filter({
    hasText: 'Test Backpack',
  });

  await product
    .getByRole('button', {
      name: 'Add to Cart',
    })
    .click();

  await page.reload();
  await page.getByRole('button', { name: 'Open Cart' }).click();

  await expect(page.getByText('Total items: 1', { exact: true })).toBeVisible();

  await expect(page.getByText('Total price: $20.00', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();

  await page.getByRole('link', { name: 'Home' }).click();

  await expect(page.getByRole('heading', { name: 'Welcome to MiniShop' })).toBeVisible();

  await page.reload();

  await page.getByRole('button', { name: 'Open Cart' }).click();
  await expect(page.getByText('Total items: 1', { exact: true })).toBeVisible();

  await expect(page.getByText('Total price: $20.00', { exact: true })).toBeVisible();

  await expect(page.getByRole('img', { name: 'Test Backpack', exact: true })).toBeVisible();
});
