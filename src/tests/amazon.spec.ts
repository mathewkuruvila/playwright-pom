import { test, expect } from '@playwright/test';
import { PageFactory } from '../pages/pageFactory';

test.describe('Amazon.com.au - Laptop Purchase Flow', () => {
  test('1. Search for laptop, select best rated, add to cart, and verify cart contents', async ({
    page,
  }) => {
    const pageFactory = new PageFactory(page);
    const searchPage = pageFactory.getAmazonSearchPage();
    const productPage = pageFactory.getAmazonProductPage();
    const cartViewPage = pageFactory.getAmazonCartViewPage();

    // Navigate to Amazon.com.au
    await searchPage.navigateToAmazonAU();
    expect(page.url()).toContain('amazon.com.au');

    // Search for laptop
    await searchPage.searchProduct('laptop');
    await searchPage.waitForSearchResults();

    // Verify search returned results
    const resultCount = await searchPage.getSearchResultCount();
    expect(resultCount).toBeGreaterThan(0);

    // Get the best rated laptop
    const bestProduct = await searchPage.getProductWithBestRating();
    expect(bestProduct).toBeTruthy();
    expect(bestProduct?.rating).toBeGreaterThan(0);

    console.log(`Best rated laptop: ${bestProduct?.title}`);
    console.log(`Rating: ${bestProduct?.rating} stars`);

    // Click on the best rated product
    await searchPage.clickBestRatedProduct();
    await productPage.waitForPageLoad();

    // Verify product page loaded
    const productTitle = await productPage.getProductTitle();
    expect(productTitle.length).toBeGreaterThan(0);
    expect(productTitle.toLowerCase()).toContain('laptop');

    // Add to cart
    await productPage.addToCart();
    await page.waitForTimeout(2000);

    // Navigate to cart
    await cartViewPage.navigateToCart();
    await cartViewPage.waitForCartToLoad();

    // Verify cart has only one item
    const cartItemCount = await cartViewPage.getCartItemCount();
    expect(cartItemCount).toBe(1);

    // Verify the correct item is in cart
    const cartItemTitles = await cartViewPage.getCartItemTitles();
    expect(cartItemTitles.length).toBe(1);
    expect(cartItemTitles[0].toLowerCase()).toContain('laptop');
    expect(cartItemTitles[0].toLowerCase()).toContain(
      bestProduct!.title.substring(0, 20).toLowerCase()
    );

    console.log(`Cart verification successful. Item in cart: ${cartItemTitles[0]}`);
  });

  test('2. Search for gaming laptop, verify best rating selection, add to cart, and validate single item in cart', async ({
    page,
  }) => {
    const pageFactory = new PageFactory(page);
    const searchPage = pageFactory.getAmazonSearchPage();
    const productPage = pageFactory.getAmazonProductPage();
    const cartViewPage = pageFactory.getAmazonCartViewPage();

    // Navigate to Amazon.com.au
    await searchPage.navigateToAmazonAU();
    expect(page.url()).toContain('amazon.com.au');

    // Search for gaming laptop with specific criteria
    await searchPage.searchProduct('gaming laptop');
    await searchPage.waitForSearchResults();

    // Verify search returned results
    const resultCount = await searchPage.getSearchResultCount();
    expect(resultCount).toBeGreaterThan(0);

    // Collect multiple products with ratings
    const products = await searchPage.getProductsWithRatings();
    expect(products.length).toBeGreaterThan(0);

    // Find the one with best rating
    const bestProduct = products.reduce((prev, current) =>
      prev.rating > current.rating ? prev : current
    );

    expect(bestProduct.rating).toBeGreaterThan(0);
    console.log(`Selected gaming laptop: ${bestProduct.title}`);
    console.log(`Rating: ${bestProduct.rating} stars`);

    // Click on the best rated gaming laptop
    await searchPage.clickProductByIndex(bestProduct.index);
    await productPage.waitForPageLoad();

    // Verify product page loaded with correct product
    const productTitle = await productPage.getProductTitle();
    expect(productTitle.length).toBeGreaterThan(0);
    expect(productTitle.toLowerCase()).toContain('laptop');

    // Get product details before adding to cart
    const priceBeforeAdd = await productPage.getProductPrice();
    console.log(`Product price: ${priceBeforeAdd}`);

    // Add to cart
    await productPage.addToCart();
    await page.waitForTimeout(2000);

    // Navigate to cart
    await cartViewPage.navigateToCart();
    await cartViewPage.waitForCartToLoad();

    // Verify cart has exactly one item
    const cartItemCount = await cartViewPage.getCartItemCount();
    expect(cartItemCount).toBe(1);
    console.log(`Cart item count verified: ${cartItemCount} item(s)`);

    // Get cart items details
    const cartItems = await cartViewPage.getCartItemTitles();
    expect(cartItems.length).toBe(1);

    // Verify it's the correct product
    expect(cartItems[0].toLowerCase()).toContain(
      bestProduct.title.substring(0, 25).toLowerCase()
    );

    // Verify cart is not empty
    const isEmpty = await cartViewPage.isCartEmpty();
    expect(isEmpty).toBeFalsy();

    console.log(
      `✅ Test passed: Gaming laptop "${cartItems[0]}" successfully added and verified in cart`
    );
  });
});
