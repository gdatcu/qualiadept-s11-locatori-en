import { test, expect } from '@playwright/test';

test('I write the row locator before creating it', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');

  const futureRow = page.getByRole('listitem')
    .filter({ hasText: 'Created after POST' });
  await expect(futureRow).toHaveCount(0);

  await page.getByPlaceholder('ex: Testare validare login...')
    .fill('Created after POST');
  await page.getByRole('button', { name: 'Salvează' }).click();

  // The assertion retries until the POST response draws the row
  await expect(futureRow).toBeVisible();
  await expect(futureRow.getByText('Medie')).toBeVisible();
});
