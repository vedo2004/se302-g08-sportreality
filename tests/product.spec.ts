import { test, expect } from '../fixtures/test';

test.describe('Product page', () => {
  test('TC-13 name and price match between listing and product page', async ({ listingPage, page }) => {
    await listingPage.openMensShoes();
    await expect(listingPage.products.first()).toBeVisible();

    const firstCard = listingPage.products.first();
    const cardName = (await firstCard.getAttribute('data-productname'))?.trim() ?? '';
    const cardPrice = (await firstCard.getAttribute('data-productprice'))?.trim() ?? '';

    // An empty string would make the checks below pass on any page
    expect(cardName).not.toBe('');
    expect(cardPrice).not.toBe('');

    await firstCard.click();
    await expect(page.locator('h1')).toContainText(cardName);
    await expect(page.locator('body')).toContainText(cardPrice);
  });

  test('TC-14 add to cart without choosing a size', async ({ listingPage, productPage }) => {
    await listingPage.openMensShoes();
    await expect(listingPage.products.first()).toBeVisible();
    await listingPage.products.first().click();

    await expect(productPage.addToCartButton).toBeVisible();
   
    await productPage.addWithoutSize();

    await expect(productPage.cartCount).toHaveText('0');
  });

  test('TC-15 add to cart with an available size', { tag: '@smoke' }, async ({ listingPage, productPage }) => {
    await listingPage.openMensShoes();
    await expect(listingPage.products.first()).toBeVisible();

    const firstCard = listingPage.products.first();
    const name = (await firstCard.getAttribute('data-productname'))?.trim() ?? '';
    await firstCard.click();

    await productPage.chooseFirstAvailableSize();
    await productPage.addToCart();

    await expect(productPage.cartCount).toHaveText('1');
    await expect(productPage.miniCart).toContainText(name);
  });

  test('TC-16 sold-out size cannot be added', async ({ listingPage, productPage }) => {
    test.setTimeout(180_000); // this test may open several products
    await listingPage.openMensShoes();
    await expect(listingPage.products.first()).toBeVisible();

    const count = Math.min(await listingPage.products.count(), 10);
    for (let i = 0; i < count; i++) {
      await listingPage.products.nth(i).click();
      // count() does not wait, so first make sure the product page has loaded
      await expect(productPage.addToCartButton).toBeVisible();
      if ((await productPage.soldOutSizes.count()) > 0) {
        await productPage.soldOutSizes.first().click();
        await productPage.addWithoutSize();
        await expect(productPage.cartCount).toHaveText('0');
        return;
      }
      await listingPage.openMensShoes();
      await expect(listingPage.products.first()).toBeVisible();
    }

    test.skip(true, 'No sold-out size in the first 10 products');
  });

  for (const qty of [1, 2]) {
    test(`TC-17 quantity ${qty} reaches the cart correctly`, async ({ listingPage, productPage }) => {
      await listingPage.openMensShoes();
      await expect(listingPage.products.first()).toBeVisible();
      await listingPage.products.first().click();

      await productPage.chooseFirstAvailableSize();
      await productPage.setQuantity(qty);
      await productPage.addToCart();

      await expect(productPage.cartCount).toHaveText(String(qty));
    });
  }
});