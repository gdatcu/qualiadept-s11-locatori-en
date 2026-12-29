import { test, expect } from '@playwright/test';

test('counter of active and completed tasks', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');

  const rows = page.getByRole('listitem');
  const checked = page.getByRole('checkbox', { checked: true });
  const completedRows = rows.filter({ has: checked });
  const activeRows = rows.filter({ hasNot: checked });

  for (const fragment of ['delectus', 'fugiat', 'laboriosam']) {
    await rows.filter({ hasText: fragment }).getByRole('checkbox').check();
  }
  await expect(completedRows).toHaveCount(3);
  await expect(activeRows).toHaveCount(2);

  await rows.filter({ hasText: 'fugiat' }).getByRole('checkbox').uncheck();
  await expect(completedRows).toHaveCount(2);
  await expect(activeRows).toHaveCount(3);
});
