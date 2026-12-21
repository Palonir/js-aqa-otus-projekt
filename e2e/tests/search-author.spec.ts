import { test, expect } from '@playwright/test';

test('Поиск по слову «чечерин» показывает автора в блоке «Авторы»', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-search-open]').first().click();
  await page.getByPlaceholder('Найти автора, книгу, пост или арт...').fill('чечерин');

  const authorsBlock = page
    .locator('#navbar-search-results .navbar-search-result-list')
    .filter({ has: page.locator('.section-header .title b', { hasText: 'Авторы' }) });

  const authorNames = authorsBlock.locator('.profile-name .text-truncate');
  await expect(authorNames.first()).toBeVisible();

  const names = await authorNames.allInnerTexts();
  expect(names.length).toBeGreaterThan(0);
  for (const name of names) {
    expect(name).toContain('Чечерин');
  }
});
