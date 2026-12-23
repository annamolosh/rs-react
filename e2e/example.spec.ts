import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.

test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});

test('navigates to the characters catalog', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Characters', exact: true }).click();

  await expect(page).toHaveURL(/\/characters/u);
  await expect(page.getByRole('paragraph').filter({ hasText: /^Characters$/u })).toBeVisible();
});

test('opens and closes character details', async ({ page }) => {
  await page.goto('/characters');

  const characterLink = page.getByRole('link', { name: /rick sanchez/iu });

  await expect(characterLink).toBeVisible();
  await characterLink.click();

  await expect(page).toHaveURL(/\/characters\/details\/1/u);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' }).last()).toBeVisible();

  await page.getByRole('button', { name: 'Close' }).click();

  await expect(page).toHaveURL(/\/characters/u);
});

test('shows the 404 page for an unknown route', async ({ page }) => {
  await page.goto('/unknown-page');

  await expect(page.getByText('This page does not exist.')).toBeVisible();

  await expect(page.getByRole('link', { name: /back to home/iu })).toBeVisible();
});
