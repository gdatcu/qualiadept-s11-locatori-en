import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('within() reads “the Delete button, in the fugiat row”', async ({ page }) => {
  const row = page.getByRole('listitem').filter({ hasText: 'fugiat' });
  const deleteButton = page.getByRole('button', { name: 'Șterge' });

  await expect(deleteButton.within(row)).toHaveCount(1);
  await expect(row.getByRole('button', { name: 'Șterge' })).toHaveCount(1);
});

test('visible() ignores the hidden error message', async ({ page }) => {
  const errorMessage = page.getByText('Numele task-ului nu poate fi gol!');
  await expect(errorMessage).toHaveCount(1);
  await expect(errorMessage.visible()).toHaveCount(0);
});

test('filter({ visible: true }) also works on 1.52', async ({ page }) => {
  const errorMessage = page.getByText('Numele task-ului nu poate fi gol!');
  await expect(errorMessage.filter({ visible: true })).toHaveCount(0);
  await expect(errorMessage).toBeHidden();
});
