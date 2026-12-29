import { test, expect } from '@playwright/test';

test('the promo pop-up does not have the dialog role', async ({ page }) => {
  await page.clock.install();          // we control the random timer (S10)
  await page.goto('/');
  await page.clock.fastForward(6_000); // the pop-up surely appears by 6 s

  const title = page.getByRole('heading', { name: 'Ofertă Specială' });
  await expect(title).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0); // the a11y gap

  await page.getByRole('button', { name: 'Nu, mulțumesc' }).click();
  await expect(title).toBeHidden();
});
