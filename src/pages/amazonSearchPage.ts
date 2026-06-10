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
    // Primary: CSS/ID locators for stable elements, Fallback: getByRole
    this.searchInput = page.locator('#twotabsearchtextbox');
    
    // Amazon search button - try multiple strategies
    this.searchButton = page.locator('input#nav-search-submit-button').or(
      page.locator('[aria-label*="search"]').or(
        page.getByRole('button', { name: /search/i })
      )
    );
    
    this.searchResults = page.locator('[data-component-type="s-search-result"]').or(
      page.locator('[data-result]')
    );
    
    this.productLinks = page.locator('a[href*="/dp/"]').or(
      page.getByRole('link', { name: /\$|price/i })
    );
    
    this.productTitles = page.locator('h2 a span');
    this.productRatings = page.locator('[data-rating]');
    this.productPrices = page.locator('.a-price-whole');
    this.filterSection = page.locator('[data-feature-name]');
    this.loadingIndicator = page.locator('.s-loading-spinner');
  }

  async navigateToAmazonAU(): Promise<void> {
    await this.goto('https://www.amazon.com.au');
    await this.actions.waitForLoadState();
    // Handle the location alert if it appears
    await this.handleLocationAlert();
  }

  async searchProduct(searchTerm: string): Promise<void> {
    await this.actions.waitForElement(this.searchInput, 10000);
    await this.actions.fill(this.searchInput, searchTerm);
    // Press Enter to submit the search instead of clicking button
    await this.actions.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
    // Wait for at least one result to load
    await this.page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 15000 });
  }

  async getSearchResultCount(): Promise<number> {
    return await this.actions.getCount(this.searchResults);
  }

  async getProductsWithRatings(): Promise<
    Array<{ title: string; rating: number; link: string; asin: string; index: number }>
  > {
    // Wait for results to load
    await this.page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 15000 });
    
    // Extract products using JavaScript to access DOM directly
    const products = await this.page.evaluate(() => {
      const results: Array<{ title: string; rating: number; link: string; asin: string; index: number }> = [];
      const resultElements = document.querySelectorAll('[data-component-type="s-search-result"], [data-result]');
      
      for (let i = 0; i < Math.min(resultElements.length, 10); i++) {
        const element = resultElements[i];
        
        // Extract data-asin from the result container
        const asin = element.getAttribute('data-asin') || '';
        
        // Try multiple strategies to find title
        let titleElement = element.querySelector('h2 a span') || 
                          element.querySelector('h2 a') ||
                          element.querySelector('h2');
        const title = titleElement?.textContent?.trim() || '';
        
        // Extract link - try multiple selectors
        const linkElement = element.querySelector('h2 a') || 
                           element.querySelector('a[href*="/dp/"]');
        const link = linkElement?.getAttribute('href') || '';
        
        // Extract rating from aria-label
        let rating = 0;
        const ratingElement = element.querySelector('[aria-label*="star"], .a-star-small span');
        if (ratingElement) {
          const ariaLabel = ratingElement.getAttribute('aria-label') || '';
          const ratingMatch = ariaLabel.match(/(\d+\.?\d*)/);
          rating = ratingMatch ? parseFloat(ratingMatch[1]) : 0;
        }
        
        if (title && link) {
          results.push({ title, rating, link, asin, index: i });
        }
      }
      
      return results;
    });
    
    return products;
  }

  async getProductWithBestRating(): Promise<{
    title: string;
    rating: number;
    link: string;
    asin: string;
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

  async clickBestRatedProduct(): Promise<void> {
    const bestProduct = await this.getProductWithBestRating();
    
    // if (bestProduct && bestProduct.link) {
    //   // Handle relative URLs - Amazon links are relative paths
    //   let fullUrl = bestProduct.link;
    //   if (!fullUrl.startsWith('http')) {
    //     fullUrl = 'https://www.amazon.com.au' + fullUrl;
    //   }
    //   await this.page.goto(fullUrl);
    //   await this.page.waitForLoadState('domcontentloaded');
    // }

    const dataAsin = bestProduct?.asin;
    const selector = "//div[@data-asin='" + dataAsin + "']"
    await this.actions.click(this.page.locator(selector));

  }

  async waitForSearchResults(): Promise<void> {
    await this.page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 15000 });
  }
}
