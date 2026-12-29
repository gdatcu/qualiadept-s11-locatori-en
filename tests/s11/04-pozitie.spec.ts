import { test, expect } from '@playwright/test';

test('the new task is the last row of the list', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const rows = page.getByRole('listitem');
  await expect(rows).toHaveCount(5);

  await page.getByPlaceholder('validare login').fill('Appears at the end');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  // The position IS the requirement: last() is appropriate here
  await expect(rows.last()).toContainText('Appears at the end');
  await expect(rows.filter({ hasText: 'Appears at the end' })).toHaveCount(1);
});
