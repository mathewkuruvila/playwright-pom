# Screener.in Comprehensive Test Suite

## Overview
Created **302+ test scripts** for www.screener.in organized across **13 test files** based on functionality.

## Test Files & Coverage

### 1. **auth.spec.ts** - Authentication & Login (17 tests)
- Login/logout functionality
- Email and password validation
- Invalid credentials handling
- Session persistence
- Signup flow
- Remember me functionality
- Form validation and error messages

### 2. **dashboard.spec.ts** - Dashboard & Homepage (20 tests)
- Dashboard display after login
- User profile information
- Navigation menu validation
- Market overview section
- Portfolio summary
- Watchlist summary
- Recent activity feed
- Top gainers/losers display
- Search functionality
- Page navigation

### 3. **screener.spec.ts** - Stock Screener Core (25 tests)
- Screener page display
- Filter options availability
- Stock list rendering
- Column headers validation (Symbol, Price, Market Cap, P/E, Dividend)
- Stock row clicking and navigation
- Add to watchlist functionality
- Price charts
- Financial data section
- Company information
- Search for specific stocks
- Sorting functionality (symbol, price)
- Pagination
- Results count display
- Export options
- Stock comparison

### 4. **filters.spec.ts** - Advanced Filters & Search (25 tests)
- Filter panel display
- Add new filters
- Filter by sector, industry
- Market cap range filtering
- P/E ratio filtering
- Dividend filtering
- Price filtering
- 52-week high/low filtering
- Multiple filters application
- Clear all filters
- Save filter presets
- Display saved presets
- Search by stock name/symbol
- BSE/NSE listing filters
- Financial metrics filtering (ROE, Debt-to-Equity, Current Ratio)
- Filter count display
- Predefined screener loading

### 5. **watchlist.spec.ts** - Watchlist Management (25 tests)
- Watchlist page display
- Create new watchlist
- Add stocks to watchlist
- Remove stocks from watchlist
- Display watchlist stocks
- Stock price and change display
- Rename watchlist
- Delete watchlist
- Share watchlist functionality
- Export watchlist
- Import watchlist
- Sorting (by name, price, change)
- Market cap and P/E display
- Dividend display
- Stock details navigation
- Price alerts on watchlist stocks
- Multiple watchlists handling
- Search in watchlist
- Empty watchlist handling

### 6. **portfolio.spec.ts** - Portfolio Management (25 tests)
- Portfolio page display
- Portfolio summary (Total Value, Invested, Returns)
- Holdings list display
- Add transactions
- Stock symbol, quantity, buy price, current price display
- Gain/loss display
- Portfolio allocation pie chart
- Export portfolio
- Sorting functionality (symbol, quantity, gain/loss)
- Edit transactions
- Delete transactions
- Portfolio diversification
- Sector-wise breakdown
- Performance charts
- Performance over time selection
- Portfolio metrics (XIRR, IRR, Return, Risk)
- Portfolio report generation

### 7. **settings.spec.ts** - Settings & Account Management (25 tests)
- Settings page access
- User profile information display and editing
- Password change functionality
- Email notification settings
- Price alert notifications
- Privacy settings
- Portfolio visibility
- Two-factor authentication
- API settings and key generation
- Subscription plan display
- Upgrade options
- Connected devices management
- App access revocation
- Data export options
- Account deletion option

### 8. **stock-details.spec.ts** - Individual Stock Pages (25 tests)
- Stock details page display
- Stock symbol and name
- Current stock price and percentage change
- Stock price charts
- Time period buttons for charts
- Company information section
- Sector and industry display
- Market cap, P/E ratio, dividend display
- Financial statements tabs
- Balance sheet display
- P&L statement display
- Cash flow statement display
- Historical prices display
- Peer comparison
- Analyst ratings
- News feed
- Add to watchlist from stock page
- Price alert setting
- 52-week high/low display
- Book value display
- ROE and other financial metrics

### 9. **search.spec.ts** - Search Functionality (15 tests)
- Search box display
- Search by stock symbol
- Search by company name
- Search and navigate to stock
- Search suggestions display
- Clear search box
- Empty search handling
- Search in screener page
- Search in watchlist
- Search with special characters
- Search with numbers
- Search timeout handling
- Popular searches display
- Case-insensitive search
- Partial name search

### 10. **navigation.spec.ts** - Navigation & UI Elements (25 tests)
- Responsive header display
- Logo in header
- Main navigation menu
- Navigation to home via logo
- Footer display and links
- Breadcrumb navigation
- Mobile menu button and functionality
- Dark mode toggle
- Help/support section
- Notifications icon
- User menu in header
- User dropdown menu
- Accessibility - skip to content link
- Focus states for keyboard navigation
- Loading spinners
- Error message display
- Success message display
- Page titles
- Meta descriptions
- Viewport meta tag
- Canonical URL
- Color contrast accessibility

### 11. **alerts.spec.ts** - Alerts & Notifications (25 tests)
- Notifications icon in header
- Notifications panel opening
- Notification count badge
- Price alert setting on stocks
- Alert form display
- Above price alert setting
- Below price alert setting
- Alert price value setting
- Save price alert
- My alerts display
- Alert listing
- Edit alerts
- Delete alerts
- Enable/disable alerts
- Dividend alert option
- Earnings alert option
- Delivery alert option
- Dismiss notifications
- Multiple notifications display
- Notification timestamps
- Mark as read functionality
- Clear all notifications
- Notification preferences
- Alert frequency settings
- Alert history

### 12. **performance.spec.ts** - Responsiveness & Performance (25 tests)
- Desktop layout rendering (1920x1080)
- Mobile layout rendering (375x667)
- Tablet layout rendering (768x1024)
- Responsive images
- Viewport resize handling
- Page load time < 3 seconds
- Optimized CSS
- Lazy loading images
- Network throttling handling
- Loading state display
- Resource caching
- Slow network handling
- Rendering without JavaScript
- Large table handling
- Large dataset pagination
- Infinite scroll handling
- Mobile image compression
- WebP format support
- JavaScript minification
- CSS Grid/Flexbox usage
- Orientation change handling
- Accessibility score
- Alt text for images
- Semantic HTML usage
- Scroll position maintenance

### 13. **analytics.spec.ts** - Analytics & Charts (25 tests)
- Stock price chart display
- 1-day chart view
- 5-day chart view
- 1-month chart view
- 3-month chart view
- 6-month chart view
- 1-year chart view
- All-time chart view
- Candlestick chart display
- Line chart display
- OHLC chart display
- Volume indicator
- Moving average indicator
- RSI indicator
- MACD indicator
- Bollinger Bands indicator
- Portfolio allocation chart
- Portfolio performance chart
- Sector-wise breakdown chart
- Chart export as image
- Chart zoom in
- Chart zoom out
- Chart zoom reset
- Chart tooltip on hover
- Market statistics display

## Test Statistics

| Category | Number of Tests |
|----------|-----------------|
| Authentication | 17 |
| Dashboard | 20 |
| Stock Screener | 25 |
| Advanced Filters | 25 |
| Watchlist | 25 |
| Portfolio | 25 |
| Settings | 25 |
| Stock Details | 25 |
| Search | 15 |
| Navigation | 25 |
| Alerts & Notifications | 25 |
| Performance | 25 |
| Analytics & Charts | 25 |
| **TOTAL** | **302** |

## Test Credentials
- **Email**: kuruvila.mathew@outlook.com
- **Password**: Hater@123

## Running the Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run specific test file
```bash
npx playwright test tests/auth.spec.ts
```

### Run tests matching a pattern
```bash
npx playwright test -g "Should display"
```

### Generate HTML report
```bash
npx playwright test --reporter=html
```

## Test Organization

Tests are organized by functionality:
- **auth.spec.ts** - Login/Logout/Signup flows for both authenticated and unauthenticated users
- **dashboard.spec.ts** - Dashboard features accessible after login
- **screener.spec.ts** - Core screener functionality for logged-in users
- **filters.spec.ts** - Advanced filtering and search capabilities
- **watchlist.spec.ts** - Watchlist CRUD operations
- **portfolio.spec.ts** - Portfolio tracking and analytics
- **settings.spec.ts** - User account and preference settings
- **stock-details.spec.ts** - Individual stock analysis pages
- **search.spec.ts** - Global search functionality
- **navigation.spec.ts** - UI navigation and accessibility
- **alerts.spec.ts** - Price alerts and notifications
- **performance.spec.ts** - Responsive design and performance metrics
- **analytics.spec.ts** - Charts, indicators, and data visualization

## Key Features Tested

✅ User authentication (login/logout/signup)
✅ Dashboard and homepage features
✅ Stock screening and filtering
✅ Watchlist management
✅ Portfolio tracking
✅ User settings and preferences
✅ Price alerts and notifications
✅ Search functionality
✅ Navigation and accessibility
✅ Responsive design (mobile, tablet, desktop)
✅ Performance metrics
✅ Charts and analytics
✅ Financial data display
✅ Data export/import
✅ Multi-device session management

## Best Practices Used

- Tests are organized by feature/functionality
- Each test is independent and can run in any order
- Descriptive test names indicating what is being tested
- Before hooks for common setup (login)
- Proper wait times and load state handling
- Comprehensive error handling
- Accessibility checks
- Mobile and desktop responsive testing
- Performance benchmarking
- Real user account for testing

## Notes

- Tests use real user credentials (kuruvila.mathew@outlook.com / Hater@123)
- All tests are designed to work against production site (www.screener.in)
- Tests include both positive and negative scenarios
- Mobile responsiveness tests cover various viewport sizes
- Navigation tests verify all major user journeys
- Performance tests ensure page loads within acceptable timeframes
