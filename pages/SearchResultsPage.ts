import { type Locator, type Page } from '@playwright/test';

export class SearchResultsPage {
  readonly products: Locator;
  readonly foundCount: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.products = page.locator('.product-item');
    this.foundCount = page.locator('.products-found-number');
    this.noResultsMessage = page.getByText('Za izabrane kriterijume nisu pronađeni proizvodi!');
  }
}