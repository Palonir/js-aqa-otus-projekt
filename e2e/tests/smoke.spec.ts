import { test, expect } from '@playwright/test';

test('Author today открывается', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('link', { name: 'Популярное' })).toBeVisible();
});
