import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
});

test('and(): the checkbox with “porro” in its label', async ({ page }) => {
  const checkbox = page.getByRole('checkbox').and(page.getByLabel(/porro/));
  await expect(checkbox).toHaveCount(1);
});

test('or(): the page reaches a known final state', async ({ page }) => {
  const firstRow = page.getByRole('listitem').first();
  const errorMessage = page.getByText('Eroare la aducerea datelor!');
  await expect(firstRow.or(errorMessage)).toBeVisible();
});
