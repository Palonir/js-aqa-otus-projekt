import { test, expect } from '@playwright/test';

test('Открытие страницы первой книги из блока «Популярное»', async ({ page }) => {
  await page.goto('/');

  const popular = page.locator('div.panel', { has: page.getByRole('link', { name: 'Популярное' }) }).first();
  const firstBook = popular.locator('.bookcard:not(.slick-cloned)').first();
  const titleLink = firstBook.locator('.bookcard-title a');

  const title = (await titleLink.innerText()).replace(/\s+/g, ' ').trim();
  const href = await titleLink.getAttribute('href');

  await titleLink.click();

  await expect(page).toHaveURL(href!);
  await expect(page.locator('h1')).toHaveText(title);
});
