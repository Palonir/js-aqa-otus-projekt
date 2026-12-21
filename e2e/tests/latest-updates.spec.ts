import { test, expect } from '@playwright/test';

test('Клик по «Последние обновления» открывает соответствующую страницу', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Последние обновления' }).first().click();

  await expect(page).toHaveURL(/\/work\/genre\?sorting=recent$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Новинки книг');
  await expect(page.locator('.panel-sort-order')).toContainText('по новизне');
});
