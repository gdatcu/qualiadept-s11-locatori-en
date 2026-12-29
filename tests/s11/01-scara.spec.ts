import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
});

test('three different locators point to the same select', async ({ page }) => {
  const byTestId = page.getByTestId('select-task-priority');
  const byLabel = page.getByLabel('Prioritate', { exact: true });
  const byRole = page.getByRole('combobox', { name: 'Prioritate' });

  await byRole.selectOption('high');
  await expect(byTestId).toHaveValue('high');
  await expect(byLabel).toHaveValue('high');
});
