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

  test('TC-02 search by brand name returns only that brand', async ({ page, header, searchResults }) => {
    await page.goto('/');

    // TODO: search for 'adidas' and check the URL
    await header.searchFor('adidas');
    await expect(page).toHaveURL((url) => url.searchParams.get('search') === 'adidas');

    // TODO: check that the first product is visible
    await expect(searchResults.products.first()).toBeVisible();

    // Every product is adidas
    const brands = await searchResults.brands();
    expect(brands.every((brand) => brand.toLowerCase() === 'adidas')).toBe(true);
  });

  test('TC-03 upper and lower case give the same number of results', async ({ page, header, searchResults }) => {
    await page.goto('/');

    // Search in lower case
    await header.searchFor('adidas');
    await expect(page).toHaveURL((url) => url.searchParams.get('search') === 'adidas');

    // How many products are found
    // TODO: search for 'adidas' and check the URL
    await expect(searchResults.foundCount).toHaveText(/[1-9]/); // more than zero results
    // TODO: save the count in a variable called lowerCaseCount
    const lowerCaseCount = await searchResults.foundCount.innerText();

    // Search in upper case
    // TODO: search for 'ADIDAS' and check the URL
    await header.searchFor('ADIDAS');
    await expect(page).toHaveURL((url) => url.searchParams.get('search') === 'ADIDAS');

    // TODO: check that the count is the same as lowerCaseCount
    await expect(searchResults.foundCount).toHaveText(lowerCaseCount);
  });

  test('TC-04 search for a word that does not exist shows a message', async ({ page, header, searchResults }) => {
    const term = 'nepostojeciproizvod123';
    await page.goto('/');

    // TODO: search for the term
    await header.searchFor(term);
    // TODO: check that the URL contains the term (same as in TC-01)
    await expect(page).toHaveURL((url) => url.searchParams.get('search') === term);
    // TODO: check that the "no results" message is visible
    await expect(searchResults.noResultsMessage).toBeVisible();
    // TODO: check that there are 0 products
    await expect(searchResults.products).toHaveCount(0);
  });
});