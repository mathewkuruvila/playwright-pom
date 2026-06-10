import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class AmazonProductPage extends BasePage {
  readonly productTitle: Locator;
  readonly productRating: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly buyNowButton: Locator;
  readonly productImage: Locator;
  readonly quantity: Locator;
  readonly quantityDropdown: Locator;
  readonly cartNotification: Locator;
  readonly productDescription: Locator;
  readonly addedToCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    // Use ID selectors first for better specificity and to avoid strict mode
    this.productTitle = page.locator('#productTitle');
    
    this.productRating = page.locator('[data-a-icon-star] span').or(
      page.getByRole('img', { name: /star|rating/i })
    );
    
    this.productPrice = page.locator('[data-a-color="price"]').or(
      page.locator('.a-price-whole')
    );
    
    this.addToCartButton = page.locator('#add-to-cart-button');
    
    this.buyNowButton = page.locator('#buy-now-button').or(
      page.getByRole('button', { name: /buy now/i })
    );
    
    this.productImage = page.locator('#landingImage').or(
      page.getByRole('img', { name: /product/i })
    );
    
    this.quantity = page.locator('select[name="quantity"]').or(
      page.getByLabel(/quantity/i)
    );
    
    this.quantityDropdown = page.locator('#quantity');
    
    this.cartNotification = page.locator('#btf-notification-container').or(
      page.getByRole('status')
    );
    
    this.productDescription = page.locator('[data-feature-name]');
    
    this.addedToCartMessage = page.getByText(/added to (cart|basket)/i);
  }

  async getProductTitle(): Promise<string> {
    try {
      return await this.actions.getText(this.productTitle);
    } catch {
      // Fallback: get title using evaluate
      const title = await this.page.evaluate(() => {
        const titleEl = document.querySelector('#productTitle');
        return titleEl?.textContent?.trim() || '';
      });
      return title;
    }
  }

  async getProductRating(): Promise<string> {
    try {
      return await this.actions.getText(this.productRating);
    } catch {
      return 'No rating';
    }
  }

  async getProductPrice(): Promise<string> {
    try {
      return await this.actions.getText(this.productPrice);
    } catch {
      return 'Price not available';
    }
  }

  async addToCart(): Promise<void> {
    await this.actions.waitForElement(this.addToCartButton, 10000);
    await this.actions.click(this.addToCartButton);
    // Wait for the add to cart action to complete
    await this.page.waitForTimeout(2000);
  }

  async setQuantity(quantity: number): Promise<void> {
    try {
      await this.actions.selectOption(this.quantity, quantity.toString());
    } catch {
      // If quantity selector not available, skip
    }
  }

  async waitForPageLoad(): Promise<void> {
    // Wait for any product title element - use multiple strategies
    await this.page.waitForSelector('h1, span#productTitle, [data-feature-index="title"]', { timeout: 15000 });
    await this.actions.waitForLoadState('networkidle');
  }

  async isAddToCartButtonVisible(): Promise<boolean> {
    return await this.actions.isVisible(this.addToCartButton);
  }

  async getCartNotificationText(): Promise<string> {
    try {
      await this.page.waitForTimeout(1000);
      return await this.actions.getText(this.cartNotification);
    } catch {
      return '';
    }
  }
}
