import { test, expect } from '../../fixtures/test-fixtures';
import { PASSWORD, USERS } from '../../test-data/users';

/**
 * The demo shop ships deliberately broken accounts. These tests describe the
 * CORRECT behaviour, so they fail against the broken account. test.fail()
 * marks them as known defects: the suite stays green while the bug exists,
 * and Playwright flags the test as soon as the bug is fixed.
 * See docs/bug-reports/BUG-001-product-images.md.
 */
test.describe('Known defects', () => {
  test('BUG-001: every product shows its own image (problem_user) @regression', async ({
    loginPage,
    inventoryPage,
  }) => {
    test.fail(true, 'BUG-001: problem_user sees the same image for every product');

    await loginPage.goto();
    await loginPage.login(USERS.problem, PASSWORD);
    await inventoryPage.expectLoaded();

    const sources = await inventoryPage.itemImages.evaluateAll((imgs) =>
      imgs.map((img) => img.getAttribute('src')),
    );
    expect(new Set(sources).size).toBe(sources.length);
  });
});
