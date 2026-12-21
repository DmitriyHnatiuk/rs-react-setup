import type { Page } from '@playwright/test';

const basePage = {
  info: { count: 2, pages: 2, next: '?page=2', prev: null },
  results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: '' }],
};

const makeCharacter = (id: number, name: string, overrides: Record<string, unknown> = {}) => ({
  ...basePage.results,
  id,
  name,
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  ...overrides,
});

const detailById: Record<string, { id: number; name: string }> = {
  '1': makeCharacter(1, 'Rick Sanchez'),
  '2': makeCharacter(2, 'Morty Smith'),
  '203': makeCharacter(203, 'Summer Clone'),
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

export async function mockApi(page: Page) {
  await page.route(
    (url) =>
      url.origin === 'https://rickandmortyapi.com' && url.pathname.startsWith('/api/character'),
    (route) => {
      const url = new URL(route.request().url());

      const segments = url.pathname.split('/').filter(Boolean);

      const characterId = segments.at(2);

      if (characterId) {
        const body = detailById?.[characterId] ?? detailById['1'];

        return route.fulfill({ status: 200, json: body });
      }

      const name = url.searchParams.get('name');
      const pageParam = url.searchParams.get('page');

      const body = name === 'Morty' ? mocks.morty : pageParam === '2' ? mocks.page2 : mocks.page1;

      return route.fulfill({ status: 200, json: body });
    },
  );
}
