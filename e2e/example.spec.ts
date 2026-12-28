import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /mini-shop/iu })).toBeVisible();
});

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 10,
  description: 'Test description',
  category: 'electronics',
  image: 'https://example.com/product.jpg',
};

test('user can add a product to the cart', async ({ page }) => {
  await page.route('https://fakestoreapi.com/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([mockProduct]),
    });
  });

  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.getByText('Cart items: 1')).toBeVisible();
});
