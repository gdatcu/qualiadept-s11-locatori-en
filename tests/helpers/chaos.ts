import type { Page } from '@playwright/test';

// The Chaos pop-up (S6) appears 2-6 seconds after loading and covers the page.
// From S11 on, we find it by what the user sees: the "Nu, mulțumesc" button.
export const closePromoAutomatically = async (page: Page): Promise<void> => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (button) => {
    await button.click();
  });
};
