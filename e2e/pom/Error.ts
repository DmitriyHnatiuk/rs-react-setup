import { expect } from '@playwright/test';

import type { Locator, Page } from '@playwright/test';

export class Error {
  readonly page: Page;

  readonly backLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backLink = page.getByRole('button', { name: 'Back' });
  }

  async expectVisible() {
    await expect(this.page.getByRole('heading', { name: /404|not found|error/iu })).toBeVisible();
  }

  async goBack() {
    await this.backLink.click();
  }
}
