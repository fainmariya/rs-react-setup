import { test, expect } from '@playwright/test';
import { mockApi } from './mock-api';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});
test('navigates between catalog pages', async ({ page }) => {
  await page.goto('/catalog?name=&page=1');

  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await page.getByRole('button', { name: /Next/iu }).click();

  await expect(page.getByRole('heading', { name: 'Summer Smith' })).toBeVisible();

  await expect(page).toHaveURL(/page=2/u);
});
test('opens and closes character details', async ({ page }) => {
  await page.goto('/catalog?name=&page=1');

  await expect(page.getByRole('heading', { name: 'Character Details' })).not.toBeVisible();

  await page.getByRole('heading', { name: 'Rick Sanchez' }).click();

  await expect(page.getByRole('heading', { name: 'Character Details' })).toBeVisible();

  await expect(page).toHaveURL(/\/catalog\/1\?/u);
  await page
    .getByRole('link', {
      name: 'Close character details',
    })
    .click();

  await expect(page.getByRole('heading', { name: 'Character Details' })).not.toBeVisible();

  await expect(page).toHaveURL('/catalog?name=&page=1');
});

test('searches characters and resets pagination', async ({ page }) => {
  await page.goto('/catalog?name=&page=2');

  await expect(page.getByRole('heading', { name: 'Summer Smith' })).toBeVisible();

  await page.getByRole('searchbox').fill('rick');

  await page.getByRole('button', { name: 'Search', exact: true }).click();

  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Summer Smith' })).not.toBeVisible();

  await expect(page).toHaveURL(/name=rick/u);
  await expect(page).toHaveURL(/page=1/u);
});
test('shows a 404 page for an unknown route', async ({ page }) => {
  await page.goto('/unknown-page');

  await expect(page.getByRole('heading', { name: '404', exact: true })).toBeVisible();

  await page.getByRole('link', { name: /Back to characters/iu }).click();

  await expect(page.getByRole('heading', { name: 'Characters', exact: true })).toBeVisible();

  await expect(page).toHaveURL(/\/catalog\?/u);
});
