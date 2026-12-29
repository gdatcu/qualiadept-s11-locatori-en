import { test, expect, type Page, type Locator } from '@playwright/test';

type Priority = 'low' | 'medium' | 'high';
const LABELS: Record<Priority, string> = {
  low: 'Scăzută', medium: 'Medie', high: 'Ridicată',
};

const rowFor = (page: Page, name: string): Locator =>
  page.getByRole('listitem').filter({ hasText: name });

const addTask = async (
  page: Page, name: string, priority: Priority = 'medium',
): Promise<Locator> => {
  await page.getByPlaceholder('validare login').fill(name);
  await page.getByLabel('Prioritate', { exact: true }).selectOption(priority);
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();
  const row = rowFor(page, name);
  await expect(row).toBeVisible();
  return row;
};

test.describe('Task Tracker – S11 Grand Finale (zero CSS selectors)', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
    await page.addLocatorHandler(promo, async (button) => {
      await button.click();
    });
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  for (const priority of ['low', 'medium', 'high'] as const) {
    test(`create with priority ${LABELS[priority]}`, async ({ page }) => {
      const row = await addTask(page, `Final ${priority}`, priority);
      await expect(row.getByText(LABELS[priority], { exact: true }))
        .toBeVisible();
      await expect(row).toHaveAttribute('data-priority', priority);
    });
  }

  test('completing a new task via its checkbox', async ({ page }) => {
    const row = await addTask(page, 'To complete');
    await row.getByRole('checkbox').check();
    await expect(row.getByText('To complete')).toHaveClass(/completed/);
  });

  test('deleting a new task with a dynamic ID', async ({ page }) => {
    const row = await addTask(page, 'To delete in the finale');
    await row.getByRole('button', { name: 'Șterge' }).click();
    await expect(row).toHaveCount(0);
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('validation of the empty field', async ({ page }) => {
    const input = page.getByPlaceholder('validare login');
    await input.fill('x');
    await input.clear();
    await expect(page.getByText('Numele task-ului nu poate fi gol!'))
      .toBeVisible();
  });

  test('button returns to "Salvează" after the POST', async ({ page }) => {
    await addTask(page, 'Button state');
    const button = page.getByRole('button', { name: /salvează/i });
    await expect(button).toHaveText('Salvează');
    await expect(button).toBeDisabled();
  });
});
