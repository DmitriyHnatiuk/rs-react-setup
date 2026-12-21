import { expect, type Locator, type Page } from '@playwright/test';

export class Details {
  readonly page: Page;
  readonly panel: Locator;
  readonly closeLink: Locator;
  readonly episodes: Locator;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.panel = page.getByRole('article');
    this.closeLink = page.getByRole('link', { name: /×|close/iu });
    this.episodes = this.panel.getByRole('heading', { name: /episodes/iu });
    this.title = page
      .getByRole('article')
      .filter({ hasText: 'Rick Sanchez×' })
      .getByRole('heading');
  }

  moreInfoLink(characterName: string): Locator {
    return this.page
      .getByRole('article')
      .filter({ hasText: characterName })
      .getByRole('link', { name: 'More' });
  }

  async expectLoaded(characterId?: string) {
    if (characterId) {
      await expect(this.page).toHaveURL(`/characters/${characterId}/`);
      return;
    }
    await expect(this.page).toHaveURL(/\/characters\/\d+$/iu);
  }

  async openDetails(characterName = 'Rick Sanchez') {
    await this.moreInfoLink(characterName).click();
  }

  async expectOpen(characterName?: string) {
    await expect(this.title).toBeVisible();
    if (characterName) {
      await expect(this.title).toHaveText(characterName);
    }
    await expect(this.panel.getByText(/episodes/iu)).toBeVisible();
  }

  async close() {
    await this.closeLink.click();
  }
}
