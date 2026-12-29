import { test, expect } from '@playwright/test';

test.describe('Task Tracker – validation and priorities (S11 refactor)', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('the cleared field shows the error and blocks saving', async ({ page }) => {
    const input = page.getByPlaceholder('validare login');
    await input.fill('Temporary text');
    await input.clear();
    await expect(page.getByText('Numele task-ului nu poate fi gol!'))
      .toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Salvează', exact: true }),
    ).toBeDisabled();
  });

  const priorities = [
    { value: 'low', label: 'Scăzută' },
    { value: 'medium', label: 'Medie' },
    { value: 'high', label: 'Ridicată' },
  ];

  for (const { value, label } of priorities) {
    test(`task with priority ${label}, displayed correctly`, async ({ page }) => {
      const name = `Task ${label}`;
      await page.getByPlaceholder('validare login').fill(name);
      await page.getByLabel('Prioritate', { exact: true }).selectOption(value);
      await page.getByRole('button', { name: 'Salvează', exact: true }).click();

      const row = page.getByRole('listitem').filter({ hasText: name });
      await expect(row).toBeVisible();
      await expect(row.getByText(label, { exact: true })).toBeVisible();
      await expect(row).toHaveAttribute('data-priority', value);
    });
  }
});
