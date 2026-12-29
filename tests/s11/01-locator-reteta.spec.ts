import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
});

test('a locator is re-evaluated on every use', async ({ page }) => {
  // The recipe exists before the page is loaded: nothing is looked up yet
  const rows = page.getByRole('listitem');
  const input = page.getByPlaceholder('ex: Testare validare login...');
  const saveButton = page.getByRole('button', { name: 'Salvează' });

  await page.goto('/');
  await expect(rows).toHaveCount(5);   // first lookup, with retry

  await input.fill('Row added by test');
  await saveButton.click();
  await expect(rows).toHaveCount(6);   // same recipe, new DOM

  await page.reload();
  await expect(rows).toHaveCount(5);   // fresh data from the server
});

test('the added row disappears after deletion', async ({ page }) => {
  const rows = page.getByRole('listitem');
  await page.goto('/');
  await expect(rows).toHaveCount(5);

  await page.getByPlaceholder('ex: Testare validare login...').fill('To delete');
  await page.getByRole('button', { name: 'Salvează' }).click();
  await expect(rows).toHaveCount(6);

  const newRow = rows.filter({ hasText: 'To delete' });
  await newRow.getByRole('button', { name: 'Șterge' }).click();
  await expect(rows).toHaveCount(5);
});
