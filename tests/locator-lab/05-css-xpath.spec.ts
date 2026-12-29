import { test, expect } from '@playwright/test';

test('CSS and XPath work, but they describe structure', async ({ page }) => {
  await page.goto('/');
  const rowsCss = page.locator('#task-list > li.task-item');
  const rowsXpath = page.locator('xpath=//ul[@id="task-list"]/li');
  const rowsByRole = page.getByRole('listitem');

  await expect(rowsCss).toHaveCount(5);
  await expect(rowsXpath).toHaveCount(5);
  await expect(rowsByRole).toHaveCount(5);
});
