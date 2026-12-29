import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('the Salvează button is found by state', async ({ page }) => {
  const disabledButton = page.getByRole('button', {
    name: 'Salvează', exact: true, disabled: true,
  });
  await expect(disabledButton).toHaveCount(1);

  await page.getByPlaceholder('ex: Testare validare login...').fill('State');
  await expect(disabledButton).toHaveCount(0);
});

test('checked task count grows with each check', async ({ page }) => {
  const checkedBoxes = page.getByRole('checkbox', { checked: true });
  await expect(checkedBoxes).toHaveCount(0);

  await page.getByRole('checkbox', { name: 'Finalizat: delectus aut autem' })
    .check();
  await page.getByRole('checkbox', { name: 'Finalizat: et porro tempora' })
    .check();
  await expect(checkedBoxes).toHaveCount(2);
  await expect(page.getByRole('checkbox', { checked: false })).toHaveCount(3);
});

test('the checked checkbox belongs to the chosen task', async ({ page }) => {
  const row = page.getByRole('listitem').filter({ hasText: 'fugiat veniam' });
  await row.getByRole('checkbox').check();

  const checked = page.getByRole('checkbox', { checked: true });
  await expect(checked).toHaveCount(1);
  await expect(checked).toHaveAccessibleName('Finalizat: fugiat veniam minus');
  await expect(row.getByText('fugiat veniam minus')).toHaveClass(/completed/);
});
