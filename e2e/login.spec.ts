// import { test, expect } from '@playwright/test';
// import type { Page } from '@playwright/test';

// const EMAIL = process.env.E2E_EMAIL;
// const PASSWORD = process.env.E2E_PASSWORD;
// const BASE = process.env.BASE_URL;

// async function gotoLogin(page: Page) {
//   await page.goto('/login', { waitUntil: 'domcontentloaded' });
//   await expect(page.locator('form.form')).toBeVisible();
// }

// async function fillLoginForm(page: Page, email: string, password: string) {
//   await page.getByPlaceholder('Enter your email').fill(email);
//   await page.getByPlaceholder('Enter your password').fill(password);
//   await page.getByRole('button', { name: /log in/i }).click();
// }

// async function expectOnContent(page: Page) {
//   await page.waitForURL('/content', { timeout: 10_000 });
//   await expect(page).toHaveURL(`${BASE}/content`);
// }

// test.describe('Login', () => {
//   test.beforeEach(async ({ page }) => {
//     if (!EMAIL || !PASSWORD)
//       throw new Error('Set E2E_EMAIL/E2E_PASSWORD in .env');
//     await gotoLogin(page);
//   });

//   test('logs in with valid credentials and reaches /content', async ({
//     page,
//   }) => {
//     await fillLoginForm(page, EMAIL, PASSWORD);
//     await expectOnContent(page);

//     const cookies = await page.context().cookies();
//     expect(cookies.some((c) => c.name === 'accessToken')).toBeTruthy();
//   });

//   test('shows an error for wrong password and stays on /login', async ({
//     page,
//   }) => {
//     await fillLoginForm(page, EMAIL, 'wrong-password');
//     await expect(page.locator('.form__error')).toBeVisible();

//     await page.waitForURL('/login');
//     await expect(page).toHaveURL(`${BASE}/login`);
//   });
// });
