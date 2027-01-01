import { type Locator, type Page } from '@playwright/test';

export class HeaderComponent {
  readonly searchButton: Locator;
  readonly searchField: Locator;
  readonly cartCount: Locator;

  constructor(page: Page) {
    this.searchButton = page.getByRole('button', { name: 'Pretraži sajt' });
    this.searchField = page.locator('#search-text');
    this.cartCount = page.locator('#miniCartContent .header-carthor-total');
  }

  async searchFor(term: string) {
    await this.searchButton.click();
    await this.searchField.fill(term);
    await this.searchField.press('Enter');
  }
}