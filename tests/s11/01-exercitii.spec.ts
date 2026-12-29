import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
});

test('the error message appears after clearing the field', async ({ page }) => {
  const errorMessage = page.getByText('Numele task-ului nu poate fi gol!');
  const input = page.getByPlaceholder('ex: Testare validare login...');
  await page.goto('/');

  await expect(errorMessage).toBeHidden();
  await input.fill('A');
  await input.clear();
  await expect(errorMessage).toBeVisible();
});

test('no task is completed at startup', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('checkbox')).toHaveCount(5);
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
});

test('the header and the button, with semantic locators', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'QA Task Tracker', level: 1 }),
  ).toBeVisible();
  await expect(page.getByText('API Online')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Salvează', exact: true }),
  ).toBeDisabled();
});
