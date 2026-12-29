import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('getByText also finds the hidden message', async ({ page }) => {
  const errorMessage = page.getByText('Numele task-ului nu poate fi gol!');
  await expect(errorMessage).toHaveCount(1);   // exists in the DOM
  await expect(errorMessage).toBeHidden();     // but is not visible
  await expect(page.getByText('online')).toHaveText('API Online');
});

test('all 5 initial tasks have the Medie priority', async ({ page }) => {
  const list = page.getByRole('list');
  await expect(list.getByText('Medie', { exact: true })).toHaveCount(5);
  await expect(list.getByText('Ridicată', { exact: true })).toHaveCount(0);
});

test('an urgent task changes the label count', async ({ page }) => {
  await page.getByPlaceholder('validare login').fill('Urgent');
  await page.getByLabel('Prioritate', { exact: true }).selectOption('high');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const list = page.getByRole('list');
  await expect(list.getByText('Ridicată', { exact: true })).toHaveCount(1);
  await expect(list.getByText('Medie', { exact: true })).toHaveCount(5);
});
