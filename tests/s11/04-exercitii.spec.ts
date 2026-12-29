import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('deleting the completed tasks', async ({ page }) => {
  const rows = page.getByRole('listitem');
  const checked = page.getByRole('checkbox', { checked: true });
  await rows.filter({ hasText: 'delectus' }).getByRole('checkbox').check();
  await rows.filter({ hasText: 'fugiat' }).getByRole('checkbox').check();

  const completedRows = rows.filter({ has: checked });
  await expect(completedRows).toHaveCount(2);
  await completedRows.first().getByRole('button', { name: 'Șterge' }).click();
  await expect(completedRows).toHaveCount(1);
  await completedRows.first().getByRole('button', { name: 'Șterge' }).click();
  await expect(completedRows).toHaveCount(0);

  await expect(rows).toHaveCount(3);
  await expect(page.getByRole('checkbox', { checked: false })).toHaveCount(3);
});

test('two filters: the high-priority report', async ({ page }) => {
  const input = page.getByPlaceholder('validare login');
  const priority = page.getByLabel('Prioritate', { exact: true });
  const saveButton = page.getByRole('button', { name: 'Salvează', exact: true });

  await input.fill('Daily report');
  await priority.selectOption('high');
  await saveButton.click();
  await expect(page.getByRole('listitem')).toHaveCount(6);

  await input.fill('Monthly report');
  await saveButton.click();
  await expect(page.getByRole('listitem')).toHaveCount(7);

  const urgent = page.getByRole('listitem')
    .filter({ hasText: 'report' })
    .filter({ hasText: 'Ridicată' });
  await expect(urgent).toHaveCount(1);
  await expect(urgent).toContainText('Daily report');
});

test('one completed task leaves 4 active rows', async ({ page }) => {
  await page.getByLabel('Finalizat: et porro tempora').check();
  const activeRows = page.getByRole('listitem')
    .filter({ hasNot: page.getByRole('checkbox', { checked: true }) });
  await expect(activeRows).toHaveCount(4);
});
