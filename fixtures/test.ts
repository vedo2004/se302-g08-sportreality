import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../pages/HeaderComponent';
import { SearchResultsPage } from '../pages/SearchResultsPage';

// This file prepares page before each test

type Fixtures = {
  header: HeaderComponent;
  searchResults: SearchResultsPage;
};

export const test = base.extend<Fixtures>({
  // Every test gets a page that closes the cookie banner and promo popup by itself
  page: async ({ page }, use) => {
    const rejectCookies = page.getByRole('button', { name: 'Odbij', exact: true });
    await page.addLocatorHandler(rejectCookies, async () => {
      await rejectCookies.click();
    });

    const closePromo = page.locator('#onload_modal button.close');
    await page.addLocatorHandler(closePromo, async () => {
      await closePromo.click();
    });

    await use(page);
  },

  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  searchResults: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
});

export { expect };