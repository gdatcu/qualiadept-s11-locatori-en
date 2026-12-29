import { test, expect } from '@playwright/test';

test('semantic locators survive changed IDs', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);

  // "Redesign": the IDs change; the app keeps its JS references
  await page.evaluate(() => {
    for (const id of ['task-list', 'task-name', 'task-priority']) {
      document.getElementById(id)?.setAttribute('id', `${id}-v2`);
    }
  });

  await page.getByPlaceholder('validare login').fill('After redesign');
  await page.getByLabel('Prioritate', { exact: true }).selectOption('high');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const row = page.getByRole('listitem').filter({ hasText: 'After redesign' });
  await expect(row.getByText('Ridicată', { exact: true })).toBeVisible();
  await row.getByRole('checkbox').check();
  await expect(row.getByRole('checkbox')).toBeChecked();
  await row.getByRole('button', { name: 'Șterge' }).click();
  await expect(row).toHaveCount(0);
});
