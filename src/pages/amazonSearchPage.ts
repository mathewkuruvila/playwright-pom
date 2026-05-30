import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class AmazonSearchPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchResults: Locator;
  readonly productLinks: Locator;
  readonly productTitles: Locator;
  readonly productRatings: Locator;
  readonly productPrices: Locator;
  readonly filterSection: Locator;
  readonly loadingIndicator: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('#twotabsearchtextbox');
    this.searchButton = page.locator('button[type="submit"][aria-label*="Search"]');
    this.searchResults = page.locator('[data-component-type="s-search-result"]');
    this.productLinks = page.locator('a.s-no-outline[href*="/dp/"]');
    this.productTitles = page.locator('h2 a span');
    this.productRatings = page.locator('[data-rating]');
    this.productPrices = page.locator('.a-price-whole');
    this.filterSection = page.locator('[data-feature-name]');
    this.loadingIndicator = page.locator('.s-loading-spinner');
  }

  async navigateToAmazonAU(): Promise<void> {
    await this.goto('https://www.amazon.com.au');
    await this.actions.waitForLoadState();
  }

  async searchProduct(searchTerm: string): Promise<void> {
    await this.actions.fill(this.searchInput, searchTerm);
    await this.actions.click(this.searchButton);
    await this.page.waitForLoadState('domcontentloaded');
    // Wait for results to load
    await this.actions.waitForElement(this.searchResults, 10000);
  }

  async getSearchResultCount(): Promise<number> {
    return await this.actions.getCount(this.searchResults);
  }

  async getProductsWithRatings(): Promise<
    Array<{ title: string; rating: number; link: string; index: number }>
  > {
    const results = await this.searchResults.count();
    const products = [];

    for (let i = 0; i < Math.min(results, 10); i++) {
      const result = this.searchResults.nth(i);
      const titleElement = result.locator('h2 a span').first();
      const ratingElement = result.locator('.a-star-small span[aria-label], .a-icon-star-small span, [aria-label*="star"]').first();
      const linkElement = result.locator('h2 a').first();

      try {
        const title = await this.actions.getText(titleElement);
        const link = await this.actions.getAttribute(linkElement, 'href');
        let rating = 0;

        // Try to get rating - Amazon uses various formats
        try {
          const ratingText = await this.actions.getAttribute(ratingElement, 'aria-label');
          if (ratingText) {
            const ratingMatch = ratingText.match(/(\d+\.?\d*)/);
            rating = ratingMatch ? parseFloat(ratingMatch[1]) : 0;
          }
        } catch {
          // Rating not available, skip
        }

        if (title && link) {
          products.push({
            title,
            rating,
            link,
            index: i,
          });
        }
      } catch (error) {
        // Skip products with missing data
        continue;
      }
    }

    return products;
  }

  async getProductWithBestRating(): Promise<{
    title: string;
    rating: number;
    link: string;
    index: number;
  } | null> {
    const products = await this.getProductsWithRatings();

    if (products.length === 0) {
      return null;
    }

    // Sort by rating descending
    products.sort((a, b) => b.rating - a.rating);
    return products[0];
  }

  async clickProductByIndex(index: number): Promise<void> {
    const productLink = this.searchResults.nth(index).locator('h2 a');
    await this.actions.click(productLink);
    await this.page.waitForLoadState('networkidle');
  }

  async clickBestRatedProduct(): Promise<void> {
    const bestProduct = await this.getProductWithBestRating();
    if (bestProduct) {
      await this.clickProductByIndex(bestProduct.index);
      await this.page.waitForLoadState('domcontentloaded');
    }
  }

  async waitForSearchResults(): Promise<void> {
    await this.actions.waitForElement(this.searchResults, 15000);
  }
}
