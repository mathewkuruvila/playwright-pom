import { Page } from '@playwright/test';
import { Actions } from './actions';

/**
 * Base page class providing common page-level functionality.
 * Pages delegate element interactions to the Actions class.
 */
export abstract class BasePage {
  protected actions: Actions;

  constructor(protected page: Page) {
    this.actions = new Actions(page);
  }

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async getUrl(): Promise<string> {
    return this.page.url();
  }

  async getPage(): Page {
    return this.page;
  }

  async getActions(): Actions {
    return this.actions;
  }

  /**
   * Handles the Amazon location alert dialog by clicking "Address is correct" button.
   * This alert appears when Amazon detects location and asks to confirm delivery address.
   */
  async handleLocationAlert(): Promise<void> {
    try {
      // Wait for the alert dialog to appear (with a short timeout)
      const addressCorrectButton = this.page.locator('[role="alertdialog"] button:has-text("Address is correct")').or(
        this.page.getByRole('button', { name: /Address is correct/i })
      );
      
      // Check if alert is visible
      if (await addressCorrectButton.isVisible({ timeout: 3000 }).catch(() => false)) {
        await addressCorrectButton.click();
        await this.page.waitForTimeout(500); // Wait for dialog to close
      }
    } catch (error) {
      // Alert may not appear in all cases, so we silently continue
      console.log('Location alert not found or already dismissed');
    }
  }
}
