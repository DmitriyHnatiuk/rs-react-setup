import { expect, test } from '@playwright/test';

import { CharactersPage } from './pages/CharactersPage';

const basePage = {
  info: { count: 2, pages: 2, next: '?page=2', prev: null },
  results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: '' }],
};

const mocks = {
  page1: basePage,
  page2: {
    ...basePage,
    info: { ...basePage.info, next: null, prev: '?page=1' },
    results: [{ id: 203, name: 'Summer Clone', status: 'Alive', species: 'Human', image: '' }],
  },
  morty: {
    ...basePage,
    info: { ...basePage.info, count: 1, pages: 1, next: null, prev: null },
    results: [{ id: 2, name: 'Morty Smith', status: 'Alive', species: 'Human', image: '' }],
  },
};

test('searches and paginates characters', async ({ page }) => {
  await page.route('https://rickandmortyapi.com/api/character/*', (route) => {
    const url = new URL(route.request().url());
    const name = url.searchParams.get('name');
    const pageParam = url.searchParams.get('page');

    const body = name === 'Morty' ? mocks.morty : pageParam === '2' ? mocks.page2 : mocks.page1;

    return route.fulfill({ status: 200, json: body });
  });

  const charactersPage = new CharactersPage(page);
  await charactersPage.goto();
  await charactersPage.expectLoaded();
  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await charactersPage.goToNextPage();
  await expect(page).toHaveURL((url) => url.searchParams.get('page') === '2');
  await expect(page.getByText('Summer Clone')).toBeVisible();

  await charactersPage.goToPrevPage();
  await expect(page).toHaveURL((url) => url.searchParams.get('page') === '1');
  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await charactersPage.search('Morty');
  await expect(page.getByText('Morty Smith')).toBeVisible();
});
