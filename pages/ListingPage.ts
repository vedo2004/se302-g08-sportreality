import { type Locator, type Page } from '@playwright/test';
import { SearchResultsPage } from './SearchResultsPage';

export class ListingPage extends SearchResultsPage {
  readonly page: Page;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.sortSelect = page.locator('#sort');
  }

  async openMensShoes() {
    await this.page.goto('/patike/za-muskarce/za-odrasle');
  }

  async sortBy(label: string) {
    await this.sortSelect.selectOption({ label });
  }

  async prices(): Promise<number[]> {
    const raw = await this.products.evaluateAll((cards) =>
      cards.map((card) => card.getAttribute('data-productprice') ?? ''),
    );
    return raw.map((text) => Number(text.replace(/\./g, '').replace(',', '.')));
  }

    async filterByPrice(id: string) {
    // The real checkbox is hidden, so click the box around it ('..' is the parent)
    await this.page.locator(id).locator('..').click();
  }

  async filterByBrand(brand: string) {
    // [id="..."] because a CSS #id selector cannot start with a digit
    await this.page.locator(`[id="7_${brand}"]`).locator('..').click();
  }
  async priceRangeCount(min: number, max: number): Promise<number> {
    const label = this.page
      .getByText(new RegExp(`\\b${min} - ${max} KM\\s*\\(\\d+\\)`))
      .filter({ visible: true });
    const text = await label.innerText();
    return Number(text.match(/\((\d+)\)/)?.[1]);
  }
}