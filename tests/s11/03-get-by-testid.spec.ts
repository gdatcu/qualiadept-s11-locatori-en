import { test, expect } from '@playwright/test';

test('the spinner disappears when the data arrives', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');

  await expect(page.getByTestId('loading-spinner')).toBeHidden();
  const list = page.getByTestId('task-list');
  await expect(list.getByRole('listitem')).toHaveCount(5);
});

test('a new task testid changes on every run', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await page.getByPlaceholder('validare login').fill('Dynamic ID');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const button = page.getByRole('listitem').filter({ hasText: 'Dynamic ID' })
    .getByRole('button', { name: 'Șterge' });
  const testId = await button.getAttribute('data-testid');
  console.log(testId);                    // e.g.: delete-btn-1764432000123
  expect(testId).toMatch(/^delete-btn-\d{13}$/);
});
