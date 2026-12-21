import test, { expect } from '@playwright/test';

import { mockApi } from './mocks/mockApi';
import { Characters } from './pom/Characters';

test('paginates characters forward and back', async ({ page }) => {
  await mockApi(page);

  const characters = new Characters(page);

  await characters.goto();
  await characters.expectLoaded();
  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await characters.goToNextPage();
  await expect(page).toHaveURL((url) => url.searchParams.get('page') === '2');
  await expect(page.getByText('Summer Clone')).toBeVisible();

  await characters.goToPrevPage();
  await expect(page).toHaveURL((url) => url.searchParams.get('page') === '1');
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
});
