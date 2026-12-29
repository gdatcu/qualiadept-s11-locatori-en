import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('priority is chosen via the select label', async ({ page }) => {
  const priority = page.getByLabel('Prioritate', { exact: true });
  await expect(priority).toHaveValue('medium');
  await priority.selectOption({ label: 'Ridicată' });
  await expect(priority).toHaveValue('high');
});

test('a task is checked via the checkbox label', async ({ page }) => {
  const checkbox = page.getByLabel('Finalizat: et porro tempora');
  await checkbox.check();
  await expect(checkbox).toBeChecked();
});

test('the name field has no label (defect A11Y-01)', async ({ page }) => {
  await expect(page.getByLabel('Numele task-ului')).toHaveCount(0);
});
