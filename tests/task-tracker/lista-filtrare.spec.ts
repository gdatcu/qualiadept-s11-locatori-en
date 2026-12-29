import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – filtering the list', () => {
  test.beforeEach(async ({ page }) => {
    await closePromoAutomatically(page);
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('the 5 initial tasks, in order', async ({ page }) => {
    await expect(page.getByRole('listitem')).toContainText([
      'delectus aut autem',
      'quis ut nam facilis',
      'fugiat veniam minus',
      'et porro tempora',
      'laboriosam mollitia',
    ]);
  });

  test('has / hasNot separate the completed tasks', async ({ page }) => {
    const rows = page.getByRole('listitem');
    const checked = page.getByRole('checkbox', { checked: true });
    await rows.filter({ hasText: 'et porro' }).getByRole('checkbox').check();
    await expect(rows.filter({ has: checked })).toHaveCount(1);
    await expect(rows.filter({ hasNot: checked })).toHaveCount(4);
  });

  test('a new task with a dynamic ID is deleted via its row', async ({ page }) => {
    await page.getByPlaceholder('validare login').fill('Lab – to delete');
    await page.getByRole('button', { name: 'Salvează', exact: true }).click();

    const row = page.getByRole('listitem').filter({ hasText: 'Lab – to delete' });
    await expect(row).toBeVisible();
    await row.getByRole('button', { name: 'Șterge' }).click();
    await expect(row).toHaveCount(0);
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('L1: a new task adds a checkbox and a Șterge button', async ({ page }) => {
    await page.getByPlaceholder('validare login').fill('Lab – L1');
    await page.getByRole('button', { name: 'Salvează', exact: true }).click();

    await expect(page.getByRole('button', { name: 'Șterge' })).toHaveCount(6);
    await expect(page.getByRole('checkbox')).toHaveCount(6);
    const row = page.getByRole('listitem').filter({ hasText: 'Lab – L1' });
    await expect(row.getByRole('button', { name: 'Șterge' })).toBeEnabled();
  });

  test('L2: deleting a specific task, without ambiguity', async ({ page }) => {
    const row = page.getByRole('listitem').filter({ hasText: 'et porro tempora' });
    await row.getByRole('button', { name: 'Șterge' }).click();
    await expect(row).toHaveCount(0);
    await expect(page.getByRole('listitem')).toHaveCount(4);
  });
});
