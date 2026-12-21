import test, { expect } from '@playwright/test';

import { mockApi } from './mocks/mockApi';

import { Details } from './pom/Details';

test('open details', async ({ page }) => {
  await mockApi(page);

  page.goto('/');
  await expect(page).toHaveURL(/\/characters/iu);

  const detail = new Details(page);

  await detail.openDetails('Rick Sanchez');

  await detail.expectLoaded('1');

  await detail.expectOpen();

  await detail.close();

  await expect(page).toHaveURL(/\/characters/iu);
});
