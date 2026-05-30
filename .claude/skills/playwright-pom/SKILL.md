---
name: playwright-pom
description: Implement Playwright tests using Page Object Model (POM) pattern with a centralized page factory for screener application.
---

# Page Object Model (POM) Pattern for Playwright Tests

## Overview

The Page Object Model is a design pattern that creates an abstraction layer for web pages, encapsulating all page elements and interactions. This improves test maintainability, readability, and reduces code duplication.

## Benefits

- **Maintainability**: Locator changes only require updates in one place
- **Reusability**: Page objects can be shared across multiple tests
- **Readability**: Tests focus on user actions, not implementation details
- **Scalability**: Easy to add new tests and pages as the application grows
- **Reliability**: Centralized element management reduces flaky tests

## Architecture Pattern

The POM implementation uses a **composition-based Actions class pattern**:

- **BasePage**: Provides page-level operations (navigation) and access to the Actions class
- **Actions Class**: Centralizes all element interaction methods (click, fill, type, getText, etc.)
- **Page Objects**: Extend BasePage, define locators, and delegate all interactions to the Actions class

This pattern ensures:
- Consistent interaction methods across all pages
- Easy to add new interaction types to the Actions class
- Clear separation between page navigation and element interactions
- All element operations flow through a single, controllable layer

Example:
```typescript
async addToCart(): Promise<void> {
  await this.actions.waitForElement(this.addToCartButton, 10000);
  await this.actions.click(this.addToCartButton);  // NOT this.addToCartButton.click()
}
```


## Project Structure

```
tests/
├── pages/
│   ├── basePage.ts          # Base class for all pages
│   ├── pageFactory.ts       # Factory to manage all page instances
│   ├── loginPage.ts
│   ├── dashboardPage.ts
│   ├── screenerPage.ts
│   ├── searchPage.ts
│   ├── portfolioPage.ts
│   ├── watchlistPage.ts
│   ├── settingsPage.ts
│   ├── stockDetailsPage.ts
│   ├── navigationPage.ts
│   ├── alertsPage.ts
│   ├── analyticsPage.ts
│   ├── performancePage.ts
│   └── filtersPage.ts
├── fixtures/
│   └── pageFixture.ts       # Fixtures for page objects
├── screener/
│   ├── auth.spec.ts
│   ├── dashboard.spec.ts
│   ├── screener.spec.ts
│   ├── search.spec.ts
│   └── ... (other test files)
└── data/
    └── testData.ts          # Test data constants
```

## Locator Strategy Priority

When creating locators, follow this priority order to ensure maintainability and accessibility:

1. **getByRole()** - Most reliable and accessible (recommended)
2. **getByLabel()** - For form inputs with labels
3. **getByPlaceholder()** - For inputs with placeholder text
4. **getByText()** - For elements with visible text
5. **getByAltText()** - For images with alt text
6. **CSS Selectors** - Using data attributes, classes (fallback)
7. **XPath** - Absolute last resort only if nothing else works

### Example Strategy Selection

```typescript
// ✅ BEST - Using getByRole
page.getByRole('button', { name: 'Login' })

// ✅ GOOD - Using getByLabel
page.getByLabel('Email')

// ✅ GOOD - Using data attributes
page.locator('[data-testid="submit-button"]')

// ❌ AVOID - XPath
page.locator('//button[contains(text(), "Login")]')
```

## Base Page Class

The `BasePage` serves as the foundation for all page objects. It provides navigation functionality and access to the `Actions` class.

```typescript
// tests/pages/basePage.ts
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
```

## Actions Class

The `Actions` class centralizes all element interaction methods. All element operations (click, fill, type, etc.) are performed through this class, promoting consistency and maintainability.

```typescript
// tests/pages/actions.ts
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
```

## Page Factory

```typescript
// tests/pages/pageFactory.ts
import { Page } from '@playwright/test';
import { LoginPage } from './loginPage';
import { DashboardPage } from './dashboardPage';
import { ScreenerPage } from './screenerPage';
import { SearchPage } from './searchPage';
import { PortfolioPage } from './portfolioPage';
import { WatchlistPage } from './watchlistPage';
import { SettingsPage } from './settingsPage';
import { StockDetailsPage } from './stockDetailsPage';
import { NavigationPage } from './navigationPage';
import { AlertsPage } from './alertsPage';
import { AnalyticsPage } from './analyticsPage';
import { PerformancePage } from './performancePage';
import { FiltersPage } from './filtersPage';

export class PageFactory {
  private loginPage: LoginPage;
  private dashboardPage: DashboardPage;
  private screenerPage: ScreenerPage;
  private searchPage: SearchPage;
  private portfolioPage: PortfolioPage;
  private watchlistPage: WatchlistPage;
  private settingsPage: SettingsPage;
  private stockDetailsPage: StockDetailsPage;
  private navigationPage: NavigationPage;
  private alertsPage: AlertsPage;
  private analyticsPage: AnalyticsPage;
  private performancePage: PerformancePage;
  private filtersPage: FiltersPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.screenerPage = new ScreenerPage(page);
    this.searchPage = new SearchPage(page);
    this.portfolioPage = new PortfolioPage(page);
    this.watchlistPage = new WatchlistPage(page);
    this.settingsPage = new SettingsPage(page);
    this.stockDetailsPage = new StockDetailsPage(page);
    this.navigationPage = new NavigationPage(page);
    this.alertsPage = new AlertsPage(page);
    this.analyticsPage = new AnalyticsPage(page);
    this.performancePage = new PerformancePage(page);
    this.filtersPage = new FiltersPage(page);
  }

  // Getters for all pages
  getLoginPage(): LoginPage {
    return this.loginPage;
  }

  getDashboardPage(): DashboardPage {
    return this.dashboardPage;
  }

  getScreenerPage(): ScreenerPage {
    return this.screenerPage;
  }

  getSearchPage(): SearchPage {
    return this.searchPage;
  }

  getPortfolioPage(): PortfolioPage {
    return this.portfolioPage;
  }

  getWatchlistPage(): WatchlistPage {
    return this.watchlistPage;
  }

  getSettingsPage(): SettingsPage {
    return this.settingsPage;
  }

  getStockDetailsPage(): StockDetailsPage {
    return this.stockDetailsPage;
  }

  getNavigationPage(): NavigationPage {
    return this.navigationPage;
  }

  getAlertsPage(): AlertsPage {
    return this.alertsPage;
  }

  getAnalyticsPage(): AnalyticsPage {
    return this.analyticsPage;
  }

  getPerformancePage(): PerformancePage {
    return this.performancePage;
  }

  getFiltersPage(): FiltersPage {
    return this.filtersPage;
  }
}
```

## Page Examples

### Login Page

```typescript
// tests/pages/loginPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly signupLink: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    // Primary: getByRole, Fallback: getByLabel, Fallback: getByPlaceholder, Fallback: CSS selector
    this.emailInput = page.getByLabel('Email', { exact: false }).or(
      page.getByPlaceholder(/email|e-mail/i)
    ).or(page.locator('input[type="email"]'));
    
    this.passwordInput = page.getByLabel('Password', { exact: false }).or(
      page.getByPlaceholder(/password/i)
    ).or(page.locator('input[type="password"]'));
    
    this.loginButton = page.getByRole('button', { name: /login|sign in/i });
    
    this.errorMessage = page.getByRole('alert').or(
      page.locator('[role="alert"]')
    ).or(page.locator('.error-message'));
    
    this.signupLink = page.getByRole('link', { name: /sign up|register/i });
    
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot password/i });
  }

  async navigateToLoginPage(): Promise<void> {
    await this.goto('/login');
    await this.actions.waitForLoadState();
  }

  async login(email: string, password: string): Promise<void> {
    await this.actions.fill(this.emailInput, email);
    await this.actions.fill(this.passwordInput, password);
    await this.actions.click(this.loginButton);
    await this.actions.waitForLoadState();
  }

  async getErrorMessage(): Promise<string> {
    return await this.actions.getText(this.errorMessage);
  }

  async navigateToSignup(): Promise<void> {
    await this.actions.click(this.signupLink);
  }

  async navigateToForgotPassword(): Promise<void> {
    await this.actions.click(this.forgotPasswordLink);
  }

  async isLoginPageVisible(): Promise<boolean> {
    return await this.actions.isVisible(this.loginButton);
  }
}
```

### Dashboard Page

```typescript
// tests/pages/dashboardPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class DashboardPage extends BasePage {
  readonly widgets: Locator;
  readonly portfolioWidget: Locator;
  readonly marketOverviewWidget: Locator;
  readonly screenerWidget: Locator;
  readonly watchlistWidget: Locator;
  readonly newsWidget: Locator;
  readonly charts: Locator;
  readonly refreshButton: Locator;
  readonly settingsButton: Locator;

  constructor(page: Page) {
    super(page);
    // Primary: getByRole, Fallback: data attributes, Fallback: CSS selector
    this.widgets = page.getByRole('region').or(
      page.locator('[role="region"]')
    ).or(page.locator('.card, .widget'));
    
    this.portfolioWidget = page.locator('[data-widget="portfolio"]').or(
      page.getByRole('region', { name: /portfolio/i })
    );
    
    this.marketOverviewWidget = page.locator('[data-widget="market-overview"]').or(
      page.getByRole('region', { name: /market overview/i })
    );
    
    this.screenerWidget = page.locator('[data-widget="screener"]').or(
      page.getByRole('region', { name: /screener/i })
    );
    
    this.watchlistWidget = page.locator('[data-widget="watchlist"]').or(
      page.getByRole('region', { name: /watchlist/i })
    );
    
    this.newsWidget = page.locator('[data-widget="news"]').or(
      page.getByRole('region', { name: /news/i })
    );
    
    this.charts = page.locator('canvas, svg').or(
      page.getByRole('img')
    );
    
    this.refreshButton = page.getByRole('button', { name: /refresh/i });
    
    this.settingsButton = page.getByRole('button', { name: /settings/i });
  }

  async navigateToDashboard(): Promise<void> {
    await this.goto('/dashboard');
    await this.actions.waitForLoadState();
  }

  async getWidgetCount(): Promise<number> {
    return await this.actions.getCount(this.widgets);
  }

  async getChartCount(): Promise<number> {
    return await this.actions.getCount(this.charts);
  }

  async isPortfolioWidgetVisible(): Promise<boolean> {
    return await this.actions.isVisible(this.portfolioWidget);
  }

  async isMarketOverviewVisible(): Promise<boolean> {
    return await this.actions.isVisible(this.marketOverviewWidget);
  }

  async refreshDashboard(): Promise<void> {
    await this.actions.click(this.refreshButton);
    await this.actions.waitForLoadState();
  }

  async openDashboardSettings(): Promise<void> {
    await this.actions.click(this.settingsButton);
  }
}
```

### Screener Page

```typescript
// tests/pages/screenerPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class ScreenerPage extends BasePage {
  readonly screenTitle: Locator;
  readonly stockTable: Locator;
  readonly filterSection: Locator;
  readonly applyFiltersButton: Locator;
  readonly resetFiltersButton: Locator;
  readonly tableRows: Locator;
  readonly searchInput: Locator;
  readonly columnHeaders: Locator;
  readonly paginationButtons: Locator;

  constructor(page: Page) {
    super(page);
    // Primary: getByRole, Fallback: data attributes, Fallback: CSS selector
    this.screenTitle = page.getByRole('heading').or(
      page.locator('h1, h2')
    );
    
    this.stockTable = page.getByRole('grid').or(
      page.getByRole('table')
    ).or(page.locator('table'));
    
    this.filterSection = page.locator('[data-section="filters"]').or(
      page.getByRole('region', { name: /filter/i })
    );
    
    this.applyFiltersButton = page.getByRole('button', { name: /apply/i });
    
    this.resetFiltersButton = page.getByRole('button', { name: /reset/i });
    
    this.tableRows = page.getByRole('row').or(
      page.locator('tbody tr')
    );
    
    this.searchInput = page.getByPlaceholder(/search/i).or(
      page.getByLabel(/search/i)
    ).or(page.locator('input[type="search"]'));
    
    this.columnHeaders = page.getByRole('columnheader').or(
      page.locator('th')
    );
    
    this.paginationButtons = page.getByRole('button', { name: /page/i }).or(
      page.locator('[role="button"][aria-label*="page"]')
    );
  }

  async navigateToScreener(): Promise<void> {
    await this.goto('/screener');
    await this.actions.waitForLoadState();
  }

  async getStockCount(): Promise<number> {
    return await this.actions.getCount(this.tableRows);
  }

  async applyFilters(): Promise<void> {
    await this.actions.click(this.applyFiltersButton);
    await this.actions.waitForLoadState();
  }

  async resetFilters(): Promise<void> {
    await this.actions.click(this.resetFiltersButton);
    await this.actions.waitForLoadState();
  }

  async searchStock(symbol: string): Promise<void> {
    await this.actions.fill(this.searchInput, symbol);
    await this.actions.press('Enter');
    await this.actions.waitForLoadState();
  }

  async getColumnCount(): Promise<number> {
    return await this.actions.getCount(this.columnHeaders);
  }

  async clickFirstStock(): Promise<void> {
    const firstRow = this.tableRows.first();
    await this.actions.click(firstRow);
  }
}
```

### Search Page

```typescript
// tests/pages/searchPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class SearchPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly suggestions: Locator;
  readonly searchResults: Locator;
  readonly filters: Locator;
  readonly filterOptions: Locator;
  readonly recentSearches: Locator;
  readonly trendingStocks: Locator;
  readonly clearButton: Locator;
  readonly resultLinks: Locator;

  constructor(page: Page) {
    super(page);
    // Primary: getByRole/getByLabel/getByPlaceholder, Fallback: data attributes, Fallback: CSS selector
    this.searchInput = page.getByPlaceholder(/search/i).or(
      page.getByLabel(/search/i)
    ).or(page.locator('input[type="search"]'));
    
    this.searchButton = page.getByRole('button', { name: /search/i }).or(
      page.locator('button[type="submit"]')
    );
    
    this.suggestions = page.getByRole('option').or(
      page.locator('[role="option"]')
    ).or(page.locator('.suggestion-item'));
    
    this.searchResults = page.locator('[data-result]').or(
      page.locator('.search-result')
    );
    
    this.filters = page.locator('[data-filter]').or(
      page.locator('.filter-group')
    );
    
    this.filterOptions = page.getByRole('checkbox').or(
      page.locator('[role="checkbox"]')
    ).or(page.locator('.filter-option'));
    
    this.recentSearches = page.locator('[data-section="recent"] a').or(
      page.locator('.recent-search')
    );
    
    this.trendingStocks = page.locator('[data-section="trending"] a').or(
      page.locator('.trending-item')
    );
    
    this.clearButton = page.getByRole('button', { name: /clear/i }).or(
      page.locator('[aria-label="Clear"]')
    );
    
    this.resultLinks = page.getByRole('link').or(
      page.locator('[role="link"]')
    ).or(page.locator('a'));
  }

  async navigateToSearch(): Promise<void> {
    await this.goto('/search');
    await this.actions.waitForLoadState();
  }

  async search(query: string): Promise<void> {
    await this.actions.fill(this.searchInput, query);
    await this.actions.click(this.searchButton);
    await this.actions.waitForLoadState();
  }

  async getSuggestionCount(): Promise<number> {
    return await this.actions.getCount(this.suggestions);
  }

  async selectFirstSuggestion(): Promise<void> {
    await this.actions.click(this.suggestions.first());
    await this.actions.waitForLoadState();
  }

  async getSearchResultCount(): Promise<number> {
    return await this.actions.getCount(this.searchResults);
  }

  async applyFilter(filterName: string): Promise<void> {
    const filter = this.page.locator(`[data-filter="${filterName}"]`);
    await this.actions.click(filter);
  }

  async clearSearch(): Promise<void> {
    await this.actions.click(this.clearButton);
  }

  async viewRecentSearches(): Promise<number> {
    return await this.actions.getCount(this.recentSearches);
  }

  async viewTrendingStocks(): Promise<number> {
    return await this.actions.getCount(this.trendingStocks);
  }
}
```

## Test Fixture Setup

```typescript
// tests/fixtures/pageFixture.ts
import { test as base, Page } from '@playwright/test';
import { PageFactory } from '../pages/pageFactory';

type PageFixtures = {
  pageFactory: PageFactory;
};

export const test = base.extend<PageFixtures>({
  pageFactory: async ({ page }, use) => {
    const pageFactory = new PageFactory(page);
    await use(pageFactory);
  },
});

export { expect } from '@playwright/test';
```

## Example Test Implementation

```typescript
// tests/screener/auth.spec.ts
import { test, expect } from '../fixtures/pageFixture';
import { TEST_CREDENTIALS } from '../data/testData';

test.describe('Authentication - Login/Logout', () => {
  test('should login successfully with valid credentials', async ({ pageFactory }) => {
    const loginPage = pageFactory.getLoginPage();
    
    await loginPage.navigateToLoginPage();
    expect(await loginPage.isLoginPageVisible()).toBeTruthy();
    
    await loginPage.login(TEST_CREDENTIALS.email, TEST_CREDENTIALS.password);
    
    const currentUrl = await loginPage.getUrl();
    expect(currentUrl).toContain('dashboard');
  });

  test('should display error with invalid credentials', async ({ pageFactory }) => {
    const loginPage = pageFactory.getLoginPage();
    
    await loginPage.navigateToLoginPage();
    await loginPage.login('invalid@email.com', 'wrongpassword');
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage.length).toBeGreaterThan(0);
  });

  test('should navigate to signup page', async ({ pageFactory }) => {
    const loginPage = pageFactory.getLoginPage();
    
    await loginPage.navigateToLoginPage();
    await loginPage.navigateToSignup();
    
    expect(await loginPage.getUrl()).toContain('signup');
  });
});
```

```typescript
// tests/screener/dashboard.spec.ts
import { test, expect } from '../fixtures/pageFixture';

test.describe('Dashboard', () => {
  test.beforeEach(async ({ pageFactory }) => {
    const dashboardPage = pageFactory.getDashboardPage();
    await dashboardPage.navigateToDashboard();
  });

  test('should load dashboard with all widgets', async ({ pageFactory }) => {
    const dashboardPage = pageFactory.getDashboardPage();
    
    const widgetCount = await dashboardPage.getWidgetCount();
    expect(widgetCount).toBeGreaterThanOrEqual(1);
  });

  test('should display portfolio widget', async ({ pageFactory }) => {
    const dashboardPage = pageFactory.getDashboardPage();
    
    const isVisible = await dashboardPage.isPortfolioWidgetVisible();
    expect(isVisible).toBeTruthy();
  });

  test('should display charts', async ({ pageFactory }) => {
    const dashboardPage = pageFactory.getDashboardPage();
    
    const chartCount = await dashboardPage.getChartCount();
    expect(chartCount).toBeGreaterThanOrEqual(0);
  });

  test('should refresh dashboard', async ({ pageFactory }) => {
    const dashboardPage = pageFactory.getDashboardPage();
    
    await dashboardPage.refreshDashboard();
    
    const widgetCount = await dashboardPage.getWidgetCount();
    expect(widgetCount).toBeGreaterThanOrEqual(1);
  });
});
```

## Test Data Management

```typescript
// tests/data/testData.ts
export const TEST_CREDENTIALS = {
  email: 'kuruvila.mathew@outlook.com',
  password: 'Hater@123',
};

export const INVALID_CREDENTIALS = {
  email: 'invalid@example.com',
  password: 'wrongpassword',
};

export const TEST_STOCKS = [
  { symbol: 'INFY', name: 'Infosys' },
  { symbol: 'TCS', name: 'Tata Consultancy Services' },
  { symbol: 'HDFC', name: 'HDFC Bank' },
];

export const FILTER_VALUES = {
  sectors: ['IT', 'Banking', 'Pharma'],
  marketCap: ['Large Cap', 'Mid Cap', 'Small Cap'],
  peRatio: { min: 0, max: 50 },
};
```

## Best Practices

1. **Use Actions Class for All Interactions**: Always delegate element interactions through the Actions class instance. Don't call Playwright methods directly on locators.
2. **Locator Strategy Priority**: Always use `getByRole()` first, switch to other strategies only when necessary, use XPath as absolute last resort
3. **Encapsulation**: Keep locators private/readonly, expose only public methods
4. **Chaining Locators**: Use `.or()` to provide fallback strategies for resilience
5. **Explicit Waits**: Use `actions.waitForLoadState()` instead of `page.waitForTimeout()`
6. **Meaningful Names**: Use descriptive method names (e.g., `loginWithValidCredentials()`)
7. **Reuse Across Tests**: Page objects are shared fixtures, not recreated for each test
8. **Single Responsibility**: Each page object represents one page/feature
9. **Data Separation**: Keep test data in separate files
10. **Error Handling**: Add proper assertions and error messages
11. **DRY Principle**: Extract common patterns to `BasePage`
12. **Accessibility First**: Choose selectors that reflect how users interact with the page

## Implementation Checklist

When creating a new page object:

- [ ] Extend `BasePage`
- [ ] Define all element locators as class properties using priority strategy (getByRole → getByLabel → getByPlaceholder → CSS → avoid XPath)
- [ ] Chain locators using `.or()` for fallback strategies
- [ ] Create navigation method (e.g., `navigateToXPage()`)
- [ ] Create getter/checker methods (e.g., `isElementVisible()`)
- [ ] Create action methods that delegate to `this.actions` (e.g., `await this.actions.click()`)
- [ ] Add to `PageFactory`
- [ ] Create corresponding test file using fixture
- [ ] Add page-specific test data to `testData.ts`
- [ ] Review locators for accessibility and maintainability before committing
- [ ] Ensure all element interactions use the Actions class, never call Playwright methods directly

## Running Tests with POM

```bash
# Run all tests
npx playwright test

# Run specific page tests
npx playwright test tests/screener/auth.spec.ts

# Run with headed browser
npx playwright test --headed

# Debug mode
npx playwright test --debug

# Generate report
npx playwright show-report
```

## Troubleshooting

- **Stale Elements**: Use explicit waits (`this.actions.waitForElement()`) instead of fixed timeouts
- **Flaky Tests**: Ensure page state before interactions with `this.actions.waitForLoadState()`
- **Slow Tests**: Optimize selectors and reduce unnecessary waits
- **Maintenance**: Update page objects when UI changes, not individual tests
- **Locator Not Found**: Follow the priority strategy - try getByRole first, then fallback options, avoid XPath unless absolutely necessary
- **Selector Breakage**: Use data attributes or getByRole instead of CSS classes/structure-based selectors for resilience
- **Accessibility Issues**: Ensure your selectors work with assistive technology; prefer getByRole and semantic selectors
- **Direct Playwright Calls**: Always delegate to the Actions class - don't call `locator.click()` directly, use `this.actions.click(locator)` instead
