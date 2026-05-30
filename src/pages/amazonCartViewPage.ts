import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class AmazonCartViewPage extends BasePage {
  readonly cartItems: Locator;
  readonly cartItemTitles: Locator;
  readonly cartItemCount: Locator;
  readonly cartTotal: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly deleteButtons: Locator;
  readonly quantitySelectors: Locator;
  readonly cartHeader: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('[data-item-id]');
    this.cartItemTitles = page.locator('.sc-list-item h2, [data-name]');
    this.cartItemCount = page.locator(
      'span:has-text("item"), span:has-text("Item")'
    );
    this.cartTotal = page.locator('.sc-subtotal-amount, [data-a-color-price]');
    this.proceedToCheckoutButton = page.locator(
      'button:has-text("Proceed to checkout"), button[name="proceedToRetailCheckout"]'
    );
    this.emptyCartMessage = page.locator('text=Your Amazon Basket is empty');
    this.deleteButtons = page.locator('[aria-label*="Delete"], .sc-action-delete');
    this.quantitySelectors = page.locator('select[name="quantity"]');
    this.cartHeader = page.locator('h1, h2:has-text("Shopping Basket")');
    this.continueShoppingButton = page.locator('button:has-text("Continue shopping")');
  }

  async navigateToCart(): Promise<void> {
    await this.goto('https://www.amazon.com.au/cart');
    await this.actions.waitForLoadState('domcontentloaded');
  }

  async getCartItemCount(): Promise<number> {
    return await this.actions.getCount(this.cartItems);
  }

  async getCartItemTitles(): Promise<string[]> {
    const count = await this.actions.getCount(this.cartItemTitles);
    const titles = [];

    for (let i = 0; i < count; i++) {
      const title = await this.actions.getText(this.cartItemTitles.nth(i));
      if (title) {
        titles.push(title.trim());
      }
    }

    return titles;
  }

  async isCartEmpty(): Promise<boolean> {
    try {
      return await this.actions.isVisible(this.emptyCartMessage);
    } catch {
      return false;
    }
  }

  async getCartTotal(): Promise<string> {
    try {
      return await this.actions.getText(this.cartTotal);
    } catch {
      return 'N/A';
    }
  }

  async removeItemByIndex(index: number): Promise<void> {
    const deleteButton = this.deleteButtons.nth(index);
    await this.actions.click(deleteButton);
    await this.page.waitForTimeout(1000);
  }

  async proceedToCheckout(): Promise<void> {
    await this.actions.click(this.proceedToCheckoutButton);
    await this.actions.waitForLoadState();
  }

  async verifyCartContainsOnlyItem(expectedItemTitle: string): Promise<boolean> {
    const itemCount = await this.getCartItemCount();
    if (itemCount !== 1) {
      return false;
    }

    const titles = await this.getCartItemTitles();
    return (
      titles.length === 1 &&
      titles[0].toLowerCase().includes(expectedItemTitle.toLowerCase())
    );
  }

  async waitForCartToLoad(): Promise<void> {
    await this.actions.waitForLoadState();
    // Wait for either cart items or empty message
    try {
      await Promise.race([
        this.actions.waitForElement(this.cartItems, 5000),
        this.actions.waitForElement(this.emptyCartMessage, 5000),
      ]);
    } catch {
      // Continue even if elements not found
    }
  }
}
