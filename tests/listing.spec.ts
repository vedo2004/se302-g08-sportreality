import { test, expect } from '../fixtures/test';
import { priceRanges } from '../data/priceRanges';

test.describe('Product listing', () => {
  test('TC-07 sorting by lowest price orders products ascending', { tag: '@smoke' }, async ({ listingPage }) => {
    await listingPage.openMensShoes();
    await expect(listingPage.products.first()).toBeVisible();

    await listingPage.sortBy('Najjeftinije');

    // The list reloads after a moment, so repeat the check until it passes
    await expect(async () => {
      const prices = await listingPage.prices();
      expect(prices.length).toBeGreaterThan(1);
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
    }).toPass({ timeout: 15_000 });

  });

  test('TC-08 sorting by highest price orders products descending', async ({ listingPage }) => {
    await listingPage.openMensShoes();
    await expect(listingPage.products.first()).toBeVisible();

    await listingPage.sortBy('Najskuplje');

    await expect(async () => {
      const prices = await listingPage.prices();
      expect(prices.length).toBeGreaterThan(1);
      expect(prices).toEqual([...prices].sort((a, b) => b - a));
    }).toPass({ timeout: 15_000 });
  });

  // Data-driven: one separate test for each row in data/priceRanges.ts

  for (const range of priceRanges) {
    test(`TC-09 price filter ${range.min}-${range.max} KM shows only prices inside it`, async ({ page, listingPage }) => {
      await listingPage.openMensShoes();
      const expectedCount = await listingPage.priceRangeCount(range.min, range.max);

      await listingPage.filterByPrice(range.id);

      await expect(page).toHaveURL(new RegExp(`prices=${range.min}-${range.max}`));
      // The total changes to the number beside the range once the list is filtered
      await expect(listingPage.foundCount).toHaveText(new RegExp(`^\\s*${expectedCount}\\b`));
      await expect(async () => {
        const prices = await listingPage.prices();
        expect(prices.length).toBeGreaterThan(0);
        for (const price of prices) {
          expect(price).toBeGreaterThanOrEqual(range.min);
          expect(price).toBeLessThanOrEqual(range.max);

        }
      }).toPass({ timeout: 15_000 });
    });
  }

  test('TC-10 brand filter shows only that brand', async ({ listingPage }) => {
    await listingPage.openMensShoes();
    await expect(listingPage.products.first()).toBeVisible();

    await listingPage.filterByBrand('adidas');

    await expect(async () => {
      const brands = await listingPage.brands();
      expect(brands.length).toBeGreaterThan(0);
      // The list of other brands must be empty
      expect(brands.filter((brand) => brand.toLowerCase() !== 'adidas')).toEqual([]);

    }).toPass({ timeout: 15_000 });
  });

  test('TC-12 price range counts add up to the total number of products', async ({ listingPage }) => {
    await listingPage.openMensShoes();

    let sum = 0;
    for (const range of priceRanges) {
      sum += await listingPage.priceRangeCount(range.min, range.max);
    }

    await expect(listingPage.foundCount).toHaveText(new RegExp(`^\\s*${sum}\\b`));
  });
});