import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
});

test('the list contains the 5 initial tasks, in order', async ({ page }) => {
  await expect(page.getByRole('listitem')).toContainText([
    'delectus aut autem',
    'quis ut nam facilis et officia qui',
    'fugiat veniam minus',
    'et porro tempora',
    'laboriosam mollitia et enim quasi adipisci quia provident illum',
  ]);
});

test('each row has an unchecked box and a Delete button', async ({ page }) => {
  const rows = page.getByRole('listitem');
  await expect(rows).toHaveCount(5);
  for (const row of await rows.all()) {
    await expect(row.getByRole('checkbox')).not.toBeChecked();
    await expect(row.getByRole('button', { name: 'Șterge' })).toBeEnabled();
  }
});

test('after deleting, 4 tasks remain, in the same order', async ({ page }) => {
  const rows = page.getByRole('listitem');
  await rows.filter({ hasText: 'fugiat veniam minus' })
    .getByRole('button', { name: 'Șterge' }).click();

  await expect(rows).toContainText([
    'delectus aut autem',
    'quis ut nam facilis',
    'et porro tempora',
    'laboriosam mollitia',
  ]);
  await expect(rows).toHaveCount(4);
});
