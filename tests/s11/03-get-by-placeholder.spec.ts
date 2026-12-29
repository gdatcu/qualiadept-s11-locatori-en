import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
});

test('full placeholder and fragment: the same field', async ({ page }) => {
  const full = page.getByPlaceholder('ex: Testare validare login...');
  const fragment = page.getByPlaceholder('validare login');

  await full.fill('Written via placeholder');
  await expect(fragment).toHaveValue('Written via placeholder');
  await expect(page.getByRole('textbox')).toHaveValue('Written via placeholder');
});

test('new task with low priority, without testid', async ({ page }) => {
  await expect(page.getByRole('listitem')).toHaveCount(5);
  await page.getByPlaceholder('validare login').fill('Low priority');
  await page.getByLabel('Prioritate', { exact: true }).selectOption('low');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const row = page.getByRole('listitem').filter({ hasText: 'Low priority' });
  await expect(row).toBeVisible();
  await expect(row.getByText('Scăzută')).toBeVisible();
});
