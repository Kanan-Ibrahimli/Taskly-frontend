// import { test, expect, Page } from '@playwright/test';

// const BASE = process.env.BASE_URL;
// const PASSWORD = process.env.E2E_PASSWORD;

// function uniqueEmail() {
//   return `user${Date.now()}@mail.com`;
// }

// async function gotoRegister(page: Page) {
//   await page.goto('/register', { waitUntil: 'domcontentloaded' });
//   await expect(page.locator('form.form')).toBeVisible();
//   await expect(page.getByPlaceholder('Enter your name')).toBeVisible();
// }

// async function pickLanguage(page: Page, languageLabel: string) {
//   await page.getByPlaceholder('Select language').click();
//   await page.getByRole('button', { name: languageLabel }).click();
// }

// async function pickCountry(page: Page, query: string, countryLabel: string) {
//   await page.getByPlaceholder('Search your country').fill(query);
//   await page.getByRole('button', { name: countryLabel }).click();
// }

// test.describe('Registration', () => {
//   test('A new user can be registered through the signup form', async ({
//     page,
//   }) => {
//     const email = uniqueEmail();

//     await gotoRegister(page);

//     await page.getByPlaceholder('Enter your name').fill('Kanan');
//     await page.getByPlaceholder('Enter your email').fill(email);
//     await page.getByPlaceholder('Enter your password').fill(PASSWORD);
//     await page.getByPlaceholder('Confirm password').fill(PASSWORD);
//     await page.getByPlaceholder('Phone (optional)').fill('+994501112233');
//     await page.getByPlaceholder('Tell smth about you').fill('');

//     await page.getByRole('radio', { name: /^\s*male\s*$/i }).check();

//     await page.getByPlaceholder('Date of Birth').fill('1998-05-20');

//     await pickLanguage(page, 'English');

//     await pickCountry(page, 'aze', 'Azerbaijan');

//     await page.getByRole('button', { name: /register/i }).click();

//     await page.waitForURL('/login');
//     await expect(page).toHaveURL(`${BASE}/login`);
//   });
// });
