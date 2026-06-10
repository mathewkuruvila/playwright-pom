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
    // Primary: getByRole, Fallback: data attributes, Fallback: CSS selector
    this.cartItems = page.locator('[data-item-id]').or(
      page.getByRole('listitem')
    );
    
    this.cartItemTitles = page.locator('.sc-list-item h2, [data-name]').or(
      page.locator('h2, h3')
    );
    
    this.cartItemCount = page.getByText(/item/i, { exact: false }).or(
      page.locator('span:has-text("item"), span:has-text("Item")')
    );
    
    this.cartTotal = page.locator('.sc-subtotal-amount, [data-a-color-price]').or(
      page.getByText(/total|subtotal/i, { exact: false })
    );
    
    this.proceedToCheckoutButton = page.getByRole('button', { name: /proceed to checkout|checkout/i }).or(
      page.locator('button[name="proceedToRetailCheckout"]')
    );
    
    this.emptyCartMessage = page.getByText(/basket is empty|cart is empty/i);
    
    this.deleteButtons = page.getByRole('button', { name: /delete|remove/i }).or(
      page.locator('[aria-label*="Delete"]')
    ).or(page.locator('.sc-action-delete'));
    
    this.quantitySelectors = page.locator('select[name="quantity"]').or(
      page.getByLabel(/quantity/i)
    );
    
    this.cartHeader = page.getByRole('heading', { name: /cart|basket|shopping/i }).or(
      page.locator('h1, h2')
    );
    
    this.continueShoppingButton = page.getByRole('button', { name: /continue shopping/i });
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
