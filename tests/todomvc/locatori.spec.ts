import { test, expect, type Page } from '@playwright/test';

const addTodos = async (page: Page, texts: string[]): Promise<void> => {
  const input = page.getByPlaceholder('What needs to be done?');
  for (const text of texts) {
    await input.fill(text);
    await input.press('Enter');
  }
};

test.beforeEach(async ({ page }) => {
  await page.goto('./');          // baseURL: https://demo.playwright.dev/todomvc/
  await addTodos(page, ['Buy milk', 'Pay the bill']);
});

test.describe('TodoMVC – semantic locators', () => {
  test('a todo is checked via the checkbox in its row', async ({ page }) => {
    const row = page.getByTestId('todo-item')
      .filter({ hasText: 'Pay the bill' });
    await row.getByRole('checkbox', { name: 'Toggle Todo' }).check();
    await expect(row).toHaveClass(/completed/);
    await expect(page.getByTestId('todo-count')).toContainText('1');
  });

  test('the Active filter hides the completed todos', async ({ page }) => {
    await page.getByTestId('todo-item').filter({ hasText: 'Buy milk' })
      .getByRole('checkbox', { name: 'Toggle Todo' }).check();
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(page.getByTestId('todo-item')).toHaveText(['Pay the bill']);
  });

  test('Clear completed deletes only what is checked', async ({ page }) => {
    await page.getByLabel('Mark all as complete').check();
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });

  test('getByRole("listitem") also finds the footer filters', async ({ page }) => {
    await expect(page.getByTestId('todo-item')).toHaveCount(2);
    await expect(page.getByRole('listitem')).toHaveCount(5); // 2 todos + 3 filters
  });
});

test('L3: editing a todo via the field in its row', async ({ page }) => {
  const row = page.getByTestId('todo-item').filter({ hasText: 'Buy milk' });
  await row.dblclick();
  const editor = row.getByRole('textbox', { name: 'Edit' });
  await editor.fill('Buy bread');
  await editor.press('Enter');
  await expect(page.getByTestId('todo-item'))
    .toHaveText(['Buy bread', 'Pay the bill']);
});
