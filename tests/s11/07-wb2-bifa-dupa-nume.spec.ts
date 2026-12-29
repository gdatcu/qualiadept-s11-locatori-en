import { test, expect } from '@playwright/test';

test('two tasks checked by their label', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');

  const titles = ['quis ut nam facilis et officia qui', 'et porro tempora'];
  for (const title of titles) {
    await page.getByLabel(`Finalizat: ${title}`).check();
  }

  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(2);
  await expect(page.getByRole('checkbox', { checked: false })).toHaveCount(3);
  for (const title of titles) {
    await expect(page.getByText(title, { exact: true })).toHaveClass(/completed/);
  }
});
