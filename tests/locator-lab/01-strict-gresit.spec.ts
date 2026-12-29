import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

// Fails on purpose: the button locator finds 5 elements.
test('deleting a task with an ambiguous locator', async ({ page }) => {
  await closePromoAutomatically(page);
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
  await page.getByRole('button', { name: 'Șterge' }).click();
  await expect(page.getByRole('listitem')).toHaveCount(4);
});
