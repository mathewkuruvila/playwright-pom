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
}
