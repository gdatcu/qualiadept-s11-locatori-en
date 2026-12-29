import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
});

test('the emptied field shows the error and blocks saving', async ({ page }) => {
  const input = page.getByPlaceholder('validare login');
  await input.fill('Temporary text');
  await input.clear();
  await expect(page.getByText('Numele task-ului nu poate fi gol!')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Salvează', exact: true }),
  ).toBeDisabled();
});

test('the API status is shown in the header', async ({ page }) => {
  const header = page.getByRole('banner');
  await expect(header.getByText('API Online')).toBeVisible();
});

test('task 5 has the Medie priority', async ({ page }) => {
  const row = page.getByRole('listitem').filter({ hasText: 'laboriosam' });
  await expect(row.getByText('Medie', { exact: true })).toBeVisible();
});
