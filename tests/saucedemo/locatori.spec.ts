import { test, expect, type Page } from '@playwright/test';

const login = async (page: Page, user: string): Promise<void> => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
};

test.describe('SauceDemo – user-facing locators', () => {
  test('the locked-out user gets an error message', async ({ page }) => {
    await login(page, 'locked_out_user');
    await expect(page.getByText(/locked out/)).toBeVisible();
  });

  test('the product is added to the cart from its card', async ({ page }) => {
    await login(page, 'standard_user');
    const product = page.getByTestId('inventory-item')
      .filter({ hasText: 'Sauce Labs Backpack' });
    await product.getByRole('button', { name: 'Add to cart' }).click();

    await expect(product.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  test('sorting by price, chosen by the option label', async ({ page }) => {
    await login(page, 'standard_user');
    await page.getByTestId('product-sort-container')
      .selectOption({ label: 'Price (low to high)' });
    // The order IS the requirement: the first product must be the cheapest
    await expect(page.getByTestId('inventory-item').first()).toContainText('$7.99');
  });
});

test('L4: two products added from their cards', async ({ page }) => {
  await login(page, 'standard_user');
  for (const name of ['Sauce Labs Backpack', 'Sauce Labs Bike Light']) {
    await page.getByTestId('inventory-item').filter({ hasText: name })
      .getByRole('button', { name: 'Add to cart' }).click();
  }
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
});
