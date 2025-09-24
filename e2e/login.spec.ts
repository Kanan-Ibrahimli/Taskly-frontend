import { test, expect } from '@playwright/test';

const EMAIL = 'kanan@mail.com';
const PASSWORD = 'R37qj5pk@';

test.describe('Login', () => {
  test('logs in with valid credentials and reaches /content', async ({
    page,
  }) => {
    await page.goto('/login');

    await page.getByPlaceholder('Enter your email').fill(EMAIL);
    await page.getByPlaceholder('Enter your password').fill(PASSWORD);
    await page.getByRole('button', { name: /^log in$/i }).click();

    await page.waitForURL(/\/content(?:\/|$)/, { timeout: 10_000 });

    await expect(page).toHaveURL(/\/content(?:\/|$)/);
  });

  test('shows an error for wrong password and stays on /login', async ({
    page,
  }) => {
    await page.goto('/login');

    await page.getByPlaceholder('Enter your email').fill(EMAIL);
    await page.getByPlaceholder('Enter your password').fill('wrong-password');
    await page.getByRole('button', { name: /^log in$/i }).click();

    await expect(page.locator('.form__error')).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });
});
