import { expect, test } from '@playwright/test';

import { mockApi } from './mocks/mockApi';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await mockApi(page);

  await page.goto('/');

  await expect(page).toHaveURL(/\/characters/u);

  await expect(page.getByRole('heading', { level: 1, name: 'Rick & Morty' })).toBeVisible();
});
