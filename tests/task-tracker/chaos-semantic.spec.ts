import { test, expect } from '@playwright/test';

test.describe('Task Tracker – the Chaos pop-up, with semantic locators', () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('the pop-up appears after at most 6 seconds', async ({ page }) => {
    const title = page.getByRole('heading', { name: 'Ofertă Specială' });
    await expect(title).toBeHidden();
    await page.clock.fastForward(6_000);
    await expect(title).toBeVisible();
  });

  test('the "Nu, mulțumesc" button closes the pop-up', async ({ page }) => {
    await page.clock.fastForward(6_000);
    await page.getByRole('button', { name: 'Nu, mulțumesc' }).click();
    await expect(page.getByRole('heading', { level: 3 })).toHaveCount(0);
    await page.getByPlaceholder('validare login').fill('After the pop-up');
    await expect(page.getByRole('button', { name: 'Salvează', exact: true }))
      .toBeEnabled();
  });
});
