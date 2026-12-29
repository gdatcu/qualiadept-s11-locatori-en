import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('the checkbox, label and button of a row', async ({ page }) => {
  const row = page.getByRole('listitem')
    .filter({ hasText: 'quis ut nam facilis' });

  await expect(row.getByText('Medie', { exact: true })).toBeVisible();
  await row.getByRole('checkbox').check();
  await expect(row.getByRole('checkbox')).toBeChecked();

  await row.getByRole('button', { name: 'Șterge' }).click();
  await expect(row).toHaveCount(0);
});

test('a new task is checked through its row', async ({ page }) => {
  await page.getByPlaceholder('validare login').fill('Row for chaining');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const row = page.getByRole('listitem')
    .filter({ hasText: 'Row for chaining' });
  await row.getByRole('checkbox').check();
  await expect(row.getByText('Row for chaining')).toHaveClass(/completed/);
});
