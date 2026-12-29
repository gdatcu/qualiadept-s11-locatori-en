import { test, expect } from '@playwright/test';
import { closePromoAutomatically } from '../helpers/chaos';

test.describe('Task Tracker – the accessibility map', () => {
  test.beforeEach(async ({ page }) => {
    await closePromoAutomatically(page);
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('the header matches the ARIA snapshot', async ({ page }) => {
    await expect(page.getByRole('banner')).toMatchAriaSnapshot(`
      - banner:
        - heading "QA Task Tracker" [level=1]
        - text: API Online
    `);
  });

  test('every checkbox is named "Finalizat: …"', async ({ page }) => {
    for (const checkbox of await page.getByRole('checkbox').all()) {
      await expect(checkbox).toHaveAccessibleName(/^Finalizat: /);
    }
  });

  test('gap A11Y-01: the name field has no label', async ({ page }) => {
    // When the team adds the label, the test fails: we update it to getByLabel.
    await expect(page.getByLabel('Numele task-ului')).toHaveCount(0);
  });
});
