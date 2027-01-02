import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../pages/HeaderComponent';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ListingPage } from '../pages/ListingPage';
import { ProductPage } from '../pages/ProductPage';

// This file prepares page before each test

type Fixtures = {
  header: HeaderComponent;
  searchResults: SearchResultsPage;
  listingPage: ListingPage;
  productPage: ProductPage;
};

export const test = base.extend<Fixtures>({
  // Every test gets a page that closes the cookie banner and promo popup by itself
  page: async ({ page }, use) => {
    const rejectCookies = page.getByRole('button', { name: 'Odbij', exact: true });
    await page.addLocatorHandler(rejectCookies, async () => {
      await rejectCookies.click();
    });

    const promo = page.locator('#onload_modal');
    await page.addLocatorHandler(promo, async () => {
      // Click the dark area in the corner, outside the popup picture
      await promo.click({ position: { x: 5, y: 5 } });
    });

    await use(page);
  },

  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  searchResults: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },

  listingPage: async ({ page }, use) => {
    await use(new ListingPage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
});

export { expect };