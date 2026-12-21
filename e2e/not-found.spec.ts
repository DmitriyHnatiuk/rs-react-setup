import { expect, test } from '@playwright/test';

import { mockApi } from './mocks/mockApi';

import { Error } from './pom/Error';

test('shows error page on unknown route and navigates back', async ({ page }) => {
  await mockApi(page);

  await page.goto('/');
  await page.goto('/non-existent-route');

  const errorPage = new Error(page);
  await errorPage.expectVisible();

  await errorPage.goBack();

  await expect(page).toHaveURL(/\/characters/iu);
});
