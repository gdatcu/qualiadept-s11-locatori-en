import { test, expect } from '@playwright/test';

test('header has the level 1 title and API status', async ({ page }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  console.log(await header.ariaSnapshot());

  await expect(header).toMatchAriaSnapshot(`
    - banner:
      - heading "QA Task Tracker" [level=1]
      - text: API Online
  `);
});

test('the list snapshot shows the structure of a row', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
  console.log(await page.getByRole('list').ariaSnapshot());

  const row3 = page.getByRole('listitem').filter({ hasText: 'fugiat veniam' });
  await expect(row3.getByRole('button', { name: 'Șterge' })).toBeEnabled();
});
