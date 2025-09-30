import { test, expect, Page } from '@playwright/test';

const BASE = process.env.BASE_URL!;
const STRONG_PASSWORD = process.env.E2E_PASSWORD!;

function uniqueEmail() {
  return `user+${Date.now()}@mail.com`;
}
function uniqueTaskTitle() {
  return `Task ${Date.now()}`;
}

async function goto(page: Page, path: string) {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
}

async function register(page: Page, email: string, password: string) {
  await goto(page, '/register');

  await page.getByPlaceholder('Enter your name').fill('User');
  await page.getByPlaceholder('Enter your email').fill(email);
  await page.getByPlaceholder('Enter your password').fill(password);
  await page.getByPlaceholder('Confirm password').fill(password);
  await page.getByPlaceholder('Phone (optional)').fill('+994501234567');
  await page.getByRole('radio', { name: /^\s*male\s*$/i }).check();
  await page.getByPlaceholder('Date of Birth').fill('1998-05-20');

  await page.getByPlaceholder('Select language').click();
  await page.getByRole('button', { name: 'English' }).click();

  await page.getByPlaceholder('Search your country').fill('aze');
  await page.getByRole('button', { name: 'Azerbaijan' }).click();

  await page.getByRole('button', { name: /register/i }).click();
  await page.waitForURL(`${BASE}/login`);
  await expect(page).toHaveURL(`${BASE}/login`);
}

async function login(page: Page, email: string, password: string) {
  await goto(page, '/login');
  await page.getByPlaceholder('Enter your email').fill(email);
  await page.getByPlaceholder('Enter your password').fill(password);
  await page.getByRole('button', { name: /log in/i }).click();
  await page.waitForURL(`${BASE}/content`);
  await expect(page).toHaveURL(`${BASE}/content`);
}

async function logout(page: Page) {
  await page.getByRole('button', { name: /log out/i }).click();
  await page.waitForURL(`${BASE}/login`);
  await expect(page).toHaveURL(`${BASE}/login`);
}

async function createColumnTask(
  page: Page,
  columnTitle: string,
  taskTitle: string
) {
  await page.locator('.kanban-page__create-column').click();
  await page.locator('.task-column__title-input').fill(columnTitle);
  await page.locator('.task-column__add-column-button').click();

  const columnHeader = page
    .getByRole('heading', { level: 2 })
    .filter({ hasText: columnTitle });
  await expect(columnHeader).toBeVisible();

  await page
    .locator('.task-column')
    .first()
    .locator('.task-column__add-card-button', { hasText: '+ Add a card' })
    .click();

  await page.getByPlaceholder('Enter a title').fill(taskTitle);
  await page.getByRole('button', { name: /^add card$/i }).click();

  await expect(page.getByTestId('task-title')).toContainText(taskTitle);
}

test('user can register, login, create a task, logout, and see the task after re-login', async ({
  page,
}) => {
  const email = uniqueEmail();
  const password = STRONG_PASSWORD;
  const taskTitle = uniqueTaskTitle();

  await register(page, email, password);
  await login(page, email, password);

  await createColumnTask(page, 'To Do', taskTitle);

  await logout(page);

  await login(page, email, password);
  await expect(
    page.locator('.task-card__title', { hasText: taskTitle })
  ).toBeVisible();
});
