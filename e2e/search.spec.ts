import { expect, test } from '@playwright/test';

import { mockApi } from './mocks/mockApi';

import { Characters } from './pom/Characters';

test('searches characters by name', async ({ page }) => {
  await mockApi(page);

  const characters = new Characters(page);

  await characters.goto();
  await characters.expectLoaded();

  await characters.search('Morty');
  await expect(page.getByText('Morty Smith')).toBeVisible();
});
