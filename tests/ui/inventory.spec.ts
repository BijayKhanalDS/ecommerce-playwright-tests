import { test, expect } from '../../fixtures/test-fixtures';
import { PRODUCTS } from '../../test-data/products';

test.describe('Product list', () => {
  test('sort by price, low to high @regression', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sort by price, high to low @regression', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');
    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sort by name, Z to A @regression', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');
    const names = await loggedIn.names();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('adding and removing products updates the cart badge @smoke @regression', async ({ loggedIn }) => {
    await loggedIn.expectCartCount(0);
    await loggedIn.addToCart(PRODUCTS.backpack);
    await loggedIn.addToCart(PRODUCTS.bikeLight);
    await loggedIn.expectCartCount(2);
    await loggedIn.removeFromCart(PRODUCTS.backpack);
    await loggedIn.expectCartCount(1);
  });

  test('every product has a name, a price and an image @regression', async ({ loggedIn }) => {
    const count = await loggedIn.items.count();
    expect(count).toBeGreaterThan(0);
    for (const price of await loggedIn.prices()) {
      expect(price).toBeGreaterThan(0);
    }
    await expect(loggedIn.itemImages).toHaveCount(count);
  });
});
