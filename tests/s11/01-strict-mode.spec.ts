import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('an ambiguous locator finds all the Șterge buttons', async ({ page }) => {
  const allButtons = page.getByRole('button', { name: 'Șterge' });
  await expect(allButtons).toHaveCount(5); // toHaveCount is not strict
});

test('I narrow the locator to the wanted row, then act', async ({ page }) => {
  const row = page.getByRole('listitem')
    .filter({ hasText: 'fugiat veniam minus' });
  await row.getByRole('button', { name: 'Șterge' }).click();
  await expect(row).toHaveCount(0);
  await expect(page.getByRole('listitem')).toHaveCount(4);
});

test('a specific text fragment makes the filter unique', async ({ page }) => {
  const tooGeneral = page.getByRole('listitem').filter({ hasText: 'et' });
  await expect(tooGeneral).toHaveCount(3);

  const unique = page.getByRole('listitem').filter({ hasText: 'et porro' });
  await expect(unique).toHaveCount(1);
  await expect(unique).toBeVisible();
});
