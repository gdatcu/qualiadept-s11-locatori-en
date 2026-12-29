import { test, expect } from '@playwright/test';

test('deleting all tasks that contain the word "et"', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);

  const withEt = page.getByRole('listitem').filter({ hasText: /\bet\b/ });
  await expect(withEt).toHaveCount(3);

  for (let remaining = 3; remaining > 0; remaining--) {
    await withEt.first().getByRole('button', { name: 'Șterge' }).click();
    await expect(withEt).toHaveCount(remaining - 1);
  }
  await expect(page.getByRole('listitem')).toContainText([
    'delectus aut autem',
    'fugiat veniam minus',
  ]);
});
