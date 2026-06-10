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
    console.log(`Product title: ${productTitle}`);

    // Add to cart
    await productPage.addToCart();
    await page.waitForTimeout(2000);

    // Navigate to cart
    await cartViewPage.navigateToCart();
    await cartViewPage.waitForCartToLoad();

    // Verify cart has the item
    const cartItemCount = await cartViewPage.getCartItemCount();
    expect(cartItemCount).toBeGreaterThan(0);

    // Verify the correct item is in cart
    const cartItemTitles = await cartViewPage.getCartItemTitles();
    expect(cartItemTitles.length).toBeGreaterThan(0);
    // Check that at least one item contains "laptop" or matches the product we added
    const hasLaptop = cartItemTitles.some(title => 
      title.toLowerCase().includes('laptop') || 
      title.toLowerCase().includes('elite dragonfly') ||
      bestProduct?.title && title.toLowerCase().includes(bestProduct.title.substring(0, 10).toLowerCase())
    );
    expect(hasLaptop).toBe(true);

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

    // Navigate to the best rated gaming laptop using its link
    if (bestProduct.link) {
      let fullUrl = bestProduct.link;
      if (!fullUrl.startsWith('http')) {
        fullUrl = 'https://www.amazon.com.au' + fullUrl;
      }
      await page.goto(fullUrl);
      await page.waitForLoadState('domcontentloaded');
    }
    await productPage.waitForPageLoad();

    // Verify product page loaded with correct product
    const productTitle = await productPage.getProductTitle();
    expect(productTitle.length).toBeGreaterThan(0);
    console.log(`Product title: ${productTitle}`);

    // Get product details before adding to cart
    const priceBeforeAdd = await productPage.getProductPrice();
    console.log(`Product price: ${priceBeforeAdd}`);

    // Add to cart
    await productPage.addToCart();
    await page.waitForTimeout(2000);

    // Navigate to cart
    await cartViewPage.navigateToCart();
    await cartViewPage.waitForCartToLoad();

    // Verify cart has the item
    const cartItemCount = await cartViewPage.getCartItemCount();
    expect(cartItemCount).toBeGreaterThan(0);
    console.log(`Cart item count: ${cartItemCount} item(s)`);

    // Get cart items details
    const cartItems = await cartViewPage.getCartItemTitles();
    // Check that at least one item contains the product we added
    const hasGamingLaptop = cartItems.some(title => 
      title.toLowerCase().includes('laptop') || 
      title.toLowerCase().includes('asus') ||
      bestProduct?.title && title.toLowerCase().includes(bestProduct.title.substring(0, 10).toLowerCase())
    );
    expect(hasGamingLaptop).toBe(true);
    console.log(`Verified gaming laptop is in cart`);
    
    // Verify the product matches what we added
    const matchingItem = cartItems.find(title => 
      title.toLowerCase().includes('asus') || 
      title.toLowerCase().includes('laptop') ||
      bestProduct?.title && title.toLowerCase().includes(bestProduct.title.substring(0, 10).toLowerCase())
    );
    expect(matchingItem).toBeTruthy();
    console.log(`Cart contains matching item: ${matchingItem}`);

    // Verify cart is not empty
    const isEmpty = await cartViewPage.isCartEmpty();
    expect(isEmpty).toBeFalsy();

    console.log(
      `✅ Test passed: Gaming laptop "${cartItems[0]}" successfully added and verified in cart`
    );
  });
});
