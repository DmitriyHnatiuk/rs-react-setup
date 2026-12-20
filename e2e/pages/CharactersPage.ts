import { expect } from '@playwright/test';

import type { Locator, Page } from '@playwright/test';

export class CharactersPage {
  readonly page: Page;

  readonly searchInput: Locator;
  readonly searchLink: Locator;
  readonly nextPageLink: Locator;
  readonly prevPageLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('searchbox');
    this.searchLink = page.getByRole('link', { name: 'Search' });
    this.nextPageLink = page.getByRole('link', { name: /next/iu });
    this.prevPageLink = page.getByRole('link', { name: /prev/iu });
  }
  async goto() {
    await this.page.goto('/characters');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL((url) => url.pathname === '/characters');
  }

  async search(name: string) {
    await this.searchInput.fill(name);
    await this.searchLink.click();
  }

  async goToNextPage() {
    await this.nextPageLink.click();
  }

  async goToPrevPage() {
    await this.prevPageLink.click();
  }
}
