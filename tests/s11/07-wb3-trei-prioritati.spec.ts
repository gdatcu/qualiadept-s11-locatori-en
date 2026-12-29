import { test, expect } from '@playwright/test';

const tasks = [
  { name: 'One – Scăzută', value: 'low', label: 'Scăzută' },
  { name: 'Two – Medie', value: 'medium', label: 'Medie' },
  { name: 'Three – Ridicată', value: 'high', label: 'Ridicată' },
];

test('three tasks with different priorities', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const rows = page.getByRole('listitem');
  await expect(rows).toHaveCount(5);

  for (const [i, { name, value, label }] of tasks.entries()) {
    await page.getByPlaceholder('validare login').fill(name);
    await page.getByLabel('Prioritate', { exact: true }).selectOption(value);
    await page.getByRole('button', { name: 'Salvează', exact: true }).click();
    await expect(rows).toHaveCount(6 + i);

    const row = rows.filter({ hasText: name });
    await expect(row.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(rows).toHaveCount(8);
});
