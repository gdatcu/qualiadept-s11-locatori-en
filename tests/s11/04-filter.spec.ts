import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('hasNotText: the only task without Medie priority', async ({ page }) => {
  await page.getByPlaceholder('validare login').fill('Urgent task');
  await page.getByLabel('Prioritate', { exact: true }).selectOption('high');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const otherPriorities = page.getByRole('listitem')
    .filter({ hasNotText: 'Medie' });
  await expect(otherPriorities).toHaveCount(1);
  await expect(otherPriorities).toContainText('Urgent task');
});

test('has and hasNot split the list: completed/active', async ({ page }) => {
  const checked = page.getByRole('checkbox', { checked: true });
  const rows = page.getByRole('listitem');

  await rows.filter({ hasText: 'delectus' }).getByRole('checkbox').check();
  await rows.filter({ hasText: 'fugiat' }).getByRole('checkbox').check();

  await expect(rows.filter({ has: checked })).toHaveCount(2);
  await expect(rows.filter({ hasNot: checked })).toHaveCount(3);
});

test('the row found by its exact title, with has', async ({ page }) => {
  const title = page.getByText('et porro tempora', { exact: true });
  const row = page.getByRole('listitem').filter({ has: title });
  await expect(row).toHaveCount(1);
  await expect(row.getByRole('checkbox')).toHaveAccessibleName(
    'Finalizat: et porro tempora',
  );
});
