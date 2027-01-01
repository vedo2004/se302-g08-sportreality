import { test, expect } from '../fixtures/test';

test.describe('Search', () => {
  test('TC-01 search by exact product code finds that product', { tag: '@smoke' }, async ({ page, header, searchResults }) => {
    // Take a real code from the shop, so the test does not depend on one fixed product
    await page.goto('/patike/za-muskarce/za-odrasle');
    const firstProduct = searchResults.products.first();
    await expect(firstProduct).toBeVisible();
    const code = (await firstProduct.getAttribute('data-productcode')) ?? '';
    expect(code).not.toBe('');

    await header.searchFor(code);

    await expect(page).toHaveURL((url) => url.searchParams.get('search') === code);
    await expect(searchResults.products).toHaveCount(1);
    await expect(searchResults.products).toHaveAttribute('data-productcode', code);
  });
});