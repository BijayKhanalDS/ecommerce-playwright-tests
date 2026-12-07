import { test, expect } from '../../fixtures/test-fixtures';
import { CUSTOMER, MISSING_FIELD_CASES, PRODUCTS } from '../../test-data/products';

test.describe('Checkout', () => {
  test('customer can buy two products end to end @smoke @regression', async ({
    loggedIn,
    cartPage,
    checkoutPage,
  }) => {
    await loggedIn.addToCart(PRODUCTS.backpack);
    await loggedIn.addToCart(PRODUCTS.fleeceJacket);
    await loggedIn.openCart();

    await cartPage.expectLoaded();
    await cartPage.expectItems([PRODUCTS.backpack, PRODUCTS.fleeceJacket]);
    await cartPage.checkout();

    await checkoutPage.fillInformation(CUSTOMER);
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('order overview totals add up @regression', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(PRODUCTS.backpack);
    await loggedIn.addToCart(PRODUCTS.boltShirt);
    await loggedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInformation(CUSTOMER);

    const lineSum = (await checkoutPage.linePrices()).reduce((a, b) => a + b, 0);
    const subtotal = await checkoutPage.subtotal();
    const tax = await checkoutPage.tax();
    const total = await checkoutPage.total();

    // Compare in cents to avoid floating-point rounding errors.
    expect(Math.round(subtotal * 100)).toBe(Math.round(lineSum * 100));
    expect(Math.round(total * 100)).toBe(Math.round((subtotal + tax) * 100));
  });

  for (const c of MISSING_FIELD_CASES) {
    test(`checkout form requires ${c.field} @regression`, async ({ loggedIn, cartPage, checkoutPage }) => {
      await loggedIn.addToCart(PRODUCTS.bikeLight);
      await loggedIn.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation(c.info);
      await checkoutPage.expectError(c.expectedError);
    });
  }
});
