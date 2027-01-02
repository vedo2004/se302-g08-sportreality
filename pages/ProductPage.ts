import { type Locator, type Page, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly availableSizes: Locator;
  readonly soldOutSizes: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly cartCount: Locator;
  readonly miniCart: Locator;
  readonly stockText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.availableSizes = page.getByRole('listitem', { name: /^Veličina:/ });
    this.soldOutSizes = page.getByRole('listitem', { name: 'Obavijesti me kada je veličina dostupna' });
    this.quantityInput = page.locator('#product_quantity');
    this.addToCartButton = page.locator('#nb_addToCartButton');
    this.cartCount = page.locator('#miniCartContent .header-carthor-total');
    this.miniCart = page.locator('#miniCartContent');
    this.stockText = page.getByText(/dostupne zalihe/i);
  }

  async chooseFirstAvailableSize() {
    await expect(async () => {
    await this.availableSizes.first().click();
    await expect(this.stockText.first()).toBeVisible({ timeout: 2_000 });
  }).toPass({ timeout: 20_000 });
}

  async setQuantity(n: number | string) {
    await this.quantityInput.fill(String(n));
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  // Only for clicks without a size: repeating them can't add anything
  async addWithoutSize() {
    await expect(async () => {
    await this.addToCartButton.click();
    await expect(this.addToCartButton).toHaveText(/odaberite veličinu/i, { timeout: 1_000 });
  }).toPass({ timeout: 15_000 });
}
}