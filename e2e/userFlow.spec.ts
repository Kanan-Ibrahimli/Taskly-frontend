import { ROUTES } from '@/constants/routes';
import { test, expect, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

function uniqueEmail() {
  return `user${Date.now()}@mail.com`;
}
function uniquePassword() {
  return `User${Date.now()}@123`;
}

async function checkAccessibility(page: Page, stepName: string) {
  await test.step(`Accessibility Check: ${stepName}`, async () => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .exclude('.Toastify')
      .analyze();

    expect(
      accessibilityScanResults.violations,
      `Accessibility violations found during the "${stepName}" step`
    ).toHaveLength(0);
  });
}

async function goto(page: Page, path: string) {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
}

async function register(page: Page, email: string, password: string) {
  await test.step('register', async () => {
    await goto(page, ROUTES.REGISTER);

    await page.getByLabel(/^Name$/i).fill('User');
    await page.getByLabel(/^Email$/i).fill(email);
    await page.getByLabel(/^Password$/i).fill(password);
    await page.getByLabel(/^Confirm password$/i).fill(password);
    await page.getByLabel(/^Phone Number$/i).fill('+994501234567');
    await page.getByRole('radio', { name: /^\s*male\s*$/i }).check();
    await page.getByLabel(/^Date of Birth$/i).fill('1998-05-20');

    await page.getByLabel(/^Language$/i).click();
    await page.getByRole('button', { name: 'English' }).click();

    await page.getByLabel(/^Country$/i).fill('aze');
    await page.getByRole('button', { name: 'Azerbaijan' }).click();

    await page.getByTestId('register-btn').click();
    await expect(page).toHaveURL(ROUTES.LOGIN);
  });
}

async function login(page: Page, email: string, password: string) {
  await test.step('login', async () => {
    await goto(page, ROUTES.LOGIN);
    await page.getByLabel(/^Email$/i).fill(email);
    await page.getByLabel(/^Password$/i).fill(password);
    await page.getByTestId('login-btn').click();
    await expect(page).toHaveURL(ROUTES.CONTENT);

    const cookies = await page.context().cookies();
    expect(cookies.some((c) => c.name === 'accessToken')).toBeTruthy();
  });
}

async function logout(page: Page) {
  await test.step('logout', async () => {
    await page.getByTestId('logout-btn').click();
    await expect(page).toHaveURL(ROUTES.LOGIN);
  });
}

async function createColumnTask(
  page: Page,
  columnTitle: string,
  taskTitle: string
) {
  await test.step('create column & task', async () => {
    await page.getByTestId('create-column-btn').click();
    await page.getByTestId('column-title-input').fill(columnTitle);
    await page.getByTestId('add-column-btn').click();

    const columnHeader = page.getByTestId('column-title');
    await expect(columnHeader).toContainText(columnTitle);
    await expect(columnHeader).toBeVisible();

    await page.getByTestId('add-card-btn').click();

    await page.getByTestId('card-title-input').fill(taskTitle);
    await page.getByTestId('add-card-confirm-btn').click();

    await expect(page.getByTestId('task-title')).toContainText(taskTitle);
  });
}

test('user can register, login, create a task, logout, and see the task after re-login', async ({
  page,
}) => {
  const email = uniqueEmail();
  const password = uniquePassword();
  const taskTitle = 'New Task';

  await register(page, email, password);
  await checkAccessibility(page, 'Login Page after Register');

  await login(page, email, password);
  await checkAccessibility(page, 'Content Page (Board View)');

  await createColumnTask(page, 'To Do', taskTitle);
  await checkAccessibility(page, 'Content Page with New Task');

  await logout(page);
  await checkAccessibility(page, 'Login Page after Logout');

  await login(page, email, password);
  await page.reload();
  await expect(page.getByTestId('task-title')).toContainText(taskTitle);
  await expect(page.getByTestId('task-title')).toBeVisible();
});
