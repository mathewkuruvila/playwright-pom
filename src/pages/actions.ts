import { Page, Locator } from '@playwright/test';

/**
 * Actions class encapsulates all element interaction methods.
 * Pages use composition to delegate actions instead of inheriting them.
 */
export class Actions {
  constructor(private page: Page) {}

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async type(locator: Locator, value: string): Promise<void> {
    await locator.type(value);
  }

  async getText(locator: Locator): Promise<string> {
    return await locator.textContent() || '';
  }

  async getCount(locator: Locator): Promise<number> {
    return await locator.count();
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  async waitForElement(locator: Locator, timeout = 5000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  async isChecked(locator: Locator): Promise<boolean> {
    return await locator.isChecked();
  }

  async check(locator: Locator): Promise<void> {
    await locator.check();
  }

  async uncheck(locator: Locator): Promise<void> {
    await locator.uncheck();
  }

  async selectOption(locator: Locator, value: string | string[]): Promise<void> {
    await locator.selectOption(value);
  }

  async getAttribute(locator: Locator, name: string): Promise<string | null> {
    return await locator.getAttribute(name);
  }

  async press(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({ path: `./screenshots/${name}.png` });
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'domcontentloaded'): Promise<void> {
    try {
      await this.page.waitForLoadState(state);
    } catch (error) {
      // Ignore timeout - page may have loaded sufficiently
    }
  }
}
