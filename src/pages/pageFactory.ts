import { Page } from '@playwright/test';
import { AmazonSearchPage } from './amazonSearchPage';
import { AmazonProductPage } from './amazonCartPage';
import { AmazonCartViewPage } from './amazonCartViewPage';

export class PageFactory {
  private amazonSearchPage: AmazonSearchPage;
  private amazonProductPage: AmazonProductPage;
  private amazonCartViewPage: AmazonCartViewPage;

  constructor(page: Page) {
    this.amazonSearchPage = new AmazonSearchPage(page);
    this.amazonProductPage = new AmazonProductPage(page);
    this.amazonCartViewPage = new AmazonCartViewPage(page);
  }

  // Getters for Amazon pages
  getAmazonSearchPage(): AmazonSearchPage {
    return this.amazonSearchPage;
  }

  getAmazonProductPage(): AmazonProductPage {
    return this.amazonProductPage;
  }

  getAmazonCartViewPage(): AmazonCartViewPage {
    return this.amazonCartViewPage;
  }
}
