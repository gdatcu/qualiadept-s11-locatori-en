import { test, expect } from '@playwright/test';

test('the list has 5 rows, without CSS and without XPath', async ({ page }) => {
  await page.goto('/');
  const list = page.getByTestId('task-list');
  await expect(list.getByRole('listitem')).toHaveCount(5);
});

test('the save button, found by role and name', async ({ page }) => {
  await page.goto('/');
  const saveButton = page.getByRole('button', { name: 'Salvează', exact: true });
  await expect(saveButton).toBeDisabled();
  await expect(saveButton).toHaveText('Salvează');
});
