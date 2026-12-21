import { test, expect } from '@playwright/test';

test('Переход на форму регистрации', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Войти' }).first().click();
  await page.getByRole('link', { name: 'зарегистрироваться' }).click();

  await expect(page).toHaveURL(/\/account\/register/);
  await expect(page.getByPlaceholder('ФИО или псевдоним')).toBeVisible();
  await expect(page.getByPlaceholder('Электронная почта')).toBeVisible();
  await expect(page.getByPlaceholder('Пароль')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Зарегистрироваться' })).toBeVisible();
});
