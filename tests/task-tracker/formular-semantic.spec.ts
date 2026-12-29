import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – the form with semantic locators', () => {
  test.beforeEach(async ({ page }) => {
    await closePromoAutomatically(page);
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('the button is enabled on the first letter', async ({ page }) => {
    const saveButton = page.getByRole('button', { name: 'Salvează', exact: true });
    await expect(saveButton).toBeDisabled();
    await page.getByPlaceholder('validare login').fill('A');
    await expect(saveButton).toBeEnabled();
  });

  test('an urgent task appears with the Ridicată label', async ({ page }) => {
    await page.getByPlaceholder('validare login').fill('Lab – urgent');
    await page.getByLabel('Prioritate', { exact: true }).selectOption('high');
    await page.getByRole('button', { name: 'Salvează', exact: true }).click();

    const row = page.getByRole('listitem').filter({ hasText: 'Lab – urgent' });
    await expect(row.getByText('Ridicată', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Prioritate', { exact: true }))
      .toHaveValue('medium');
  });

  test('the cleared field shows the error', async ({ page }) => {
    const input = page.getByPlaceholder('validare login');
    await input.fill('temporary');
    await input.clear();
    await expect(page.getByText('Numele task-ului nu poate fi gol!'))
      .toBeVisible();
  });
});
