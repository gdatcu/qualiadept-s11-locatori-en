import { test, expect } from '@playwright/test';

test('the pop-up has a level 3 heading', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.clock.fastForward(6_000);
  await expect(page.getByRole('heading', { level: 3 }))
    .toContainText('Ofertă Specială!');
});

test('checkbox found with a partial regex name', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  const checkbox = page.getByRole('checkbox', { name: /^Finalizat: quis ut nam/ });
  await checkbox.check();
  await expect(checkbox).toBeChecked();
});

test('the priority select is accessible', async ({ page }) => {
  await page.goto('/');
  const select = page.getByTestId('select-task-priority');
  await expect(select).toHaveRole('combobox');
  await expect(select).toHaveAccessibleName('Prioritate');
});
