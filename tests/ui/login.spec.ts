import { test, expect } from '../../fixtures/test-fixtures';
import { INVALID_LOGINS, PASSWORD, USERS } from '../../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in and sees the product list @smoke @regression', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(USERS.standard, PASSWORD);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(6);
  });

  // Data-driven: one test body, one generated test per case in INVALID_LOGINS.
  for (const c of INVALID_LOGINS) {
    test(`login is rejected: ${c.title} @regression`, async ({ loginPage, page }) => {
      await loginPage.login(c.username, c.password);
      await loginPage.expectError(c.expectedError);
      await expect(page).not.toHaveURL(/inventory\.html/);
    });
  }

  test('protected page redirects to login when not logged in @regression', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in");
  });
});
