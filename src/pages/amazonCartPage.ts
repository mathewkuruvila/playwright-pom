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
    this.productTitle = page.locator('#productTitle');
    this.productRating = page.locator('[data-a-icon-star] span');
    this.productPrice = page.locator('.a-price.a-text-price.a-size-medium.a-color-price');
    this.addToCartButton = page.locator('#add-to-cart-button, [aria-label*="Add to Basket"]');
    this.buyNowButton = page.locator('#buy-now-button');
    this.productImage = page.locator('#landingImage');
    this.quantity = page.locator('select[name="quantity"]');
    this.quantityDropdown = page.locator('#quantity');
    this.cartNotification = page.locator('#btf-notification-container');
    this.productDescription = page.locator('[data-feature-name]');
    this.addedToCartMessage = page.locator(
      'text=Added to Basket, text=Added to Cart'
    );
  }

  async getProductTitle(): Promise<string> {
    return await this.actions.getText(this.productTitle);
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
    await this.actions.waitForElement(this.productTitle, 10000);
    await this.actions.waitForLoadState('domcontentloaded');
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
