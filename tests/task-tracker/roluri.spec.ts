import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – roles and names', { tag: '@smoke' }, () => {
  test.beforeEach(async ({ page }) => {
    await closePromoAutomatically(page);
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('page structure: banner, main, headings, list', async ({ page }) => {
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('QA Task Tracker');
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(2);
    await expect(page.getByRole('list')).toHaveCount(1);
  });

  test('form controls have the right role and name', async ({ page }) => {
    await expect(page.getByRole('combobox', { name: 'Prioritate' }))
      .toHaveValue('medium');
    await expect(page.getByRole('button', { name: 'Salvează', exact: true }))
      .toBeDisabled();
    await expect(page.getByTestId('input-task-name')).toHaveRole('textbox');
  });

  test('each row has a checkbox and a Șterge button', async ({ page }) => {
    await expect(page.getByRole('checkbox')).toHaveCount(5);
    await expect(page.getByRole('button', { name: 'Șterge' })).toHaveCount(5);
  });
});
