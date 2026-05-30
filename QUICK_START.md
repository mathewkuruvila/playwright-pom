# Quick Start Guide - Screener.in Test Suite

## 📊 Test Suite Overview
- **Total Tests Created**: 302+
- **Test Files**: 13 new files organized by functionality
- **Coverage**: Complete end-to-end testing for www.screener.in
- **Test Credentials**: kuruvila.mathew@outlook.com / Hater@123

## 📁 Test Files Created

```
tests/
├── auth.spec.ts              (17 tests)  - Login, logout, signup
├── dashboard.spec.ts         (20 tests)  - Dashboard and homepage
├── screener.spec.ts          (25 tests)  - Stock screener core features
├── filters.spec.ts           (25 tests)  - Advanced filters and search
├── watchlist.spec.ts         (25 tests)  - Watchlist management
├── portfolio.spec.ts         (25 tests)  - Portfolio tracking
├── settings.spec.ts          (25 tests)  - User settings and preferences
├── stock-details.spec.ts     (25 tests)  - Individual stock pages
├── search.spec.ts            (15 tests)  - Global search functionality
├── navigation.spec.ts        (25 tests)  - Navigation and UI elements
├── alerts.spec.ts            (25 tests)  - Alerts and notifications
├── performance.spec.ts       (25 tests)  - Responsiveness and performance
├── analytics.spec.ts         (25 tests)  - Charts and analytics
└── (existing files)          - todomvc.spec.ts, youtube.spec.ts
```

## 🚀 Running the Tests

### Run All Tests
```bash
npm test
```

### Run Tests in UI Mode (Interactive)
```bash
npm run test:ui
```

### Run Tests in Headed Mode (Visible Browser)
```bash
npm run test:headed
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### Run Specific Test File
```bash
npx playwright test tests/auth.spec.ts
npx playwright test tests/dashboard.spec.ts
npx playwright test tests/screener.spec.ts
```

### Run Tests Matching a Pattern
```bash
# Run all login-related tests
npx playwright test -g "login"

# Run all watchlist tests
npx playwright test tests/watchlist.spec.ts

# Run tests with specific keyword
npx playwright test -g "Should display"
```

### Generate HTML Report
```bash
npx playwright test --reporter=html
npx playwright show-report
```

### Run Tests in Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## 📋 Test Categories

### 1️⃣ Authentication Tests (auth.spec.ts)
- Login with valid/invalid credentials
- Signup flow
- Logout functionality
- Session persistence
- Password validation

**Run:** `npx playwright test tests/auth.spec.ts`

### 2️⃣ Dashboard Tests (dashboard.spec.ts)
- Dashboard display
- User profile info
- Navigation menu
- Market overview
- Portfolio summary
- Watchlist preview

**Run:** `npx playwright test tests/dashboard.spec.ts`

### 3️⃣ Screener Tests (screener.spec.ts)
- Stock filtering
- Stock list display
- Sorting functionality
- Pagination
- Stock details navigation
- Export options

**Run:** `npx playwright test tests/screener.spec.ts`

### 4️⃣ Filters Tests (filters.spec.ts)
- Advanced filters
- Sector/industry filtering
- P/E ratio filtering
- Market cap filtering
- Filter presets
- Clear filters

**Run:** `npx playwright test tests/filters.spec.ts`

### 5️⃣ Watchlist Tests (watchlist.spec.ts)
- Create watchlist
- Add/remove stocks
- Rename watchlist
- Share watchlist
- Export watchlist
- Import watchlist

**Run:** `npx playwright test tests/watchlist.spec.ts`

### 6️⃣ Portfolio Tests (portfolio.spec.ts)
- Portfolio summary
- Holdings display
- Add transactions
- Edit/delete transactions
- Allocation charts
- Performance tracking

**Run:** `npx playwright test tests/portfolio.spec.ts`

### 7️⃣ Settings Tests (settings.spec.ts)
- Profile settings
- Password change
- Notification preferences
- Privacy settings
- 2FA setup
- API key generation

**Run:** `npx playwright test tests/settings.spec.ts`

### 8️⃣ Stock Details Tests (stock-details.spec.ts)
- Stock price display
- Company information
- Financial statements
- Charts and indicators
- News feed
- Analyst ratings

**Run:** `npx playwright test tests/stock-details.spec.ts`

### 9️⃣ Search Tests (search.spec.ts)
- Search by symbol
- Search by name
- Search suggestions
- Search in different pages
- Special characters handling

**Run:** `npx playwright test tests/search.spec.ts`

### 🔟 Navigation Tests (navigation.spec.ts)
- Menu navigation
- Header/footer
- Mobile menu
- Dark mode toggle
- Accessibility checks
- Breadcrumbs

**Run:** `npx playwright test tests/navigation.spec.ts`

### 1️⃣1️⃣ Alerts Tests (alerts.spec.ts)
- Price alerts
- Alert management
- Notification settings
- Alert history
- Dividend alerts

**Run:** `npx playwright test tests/alerts.spec.ts`

### 1️⃣2️⃣ Performance Tests (performance.spec.ts)
- Desktop responsiveness
- Mobile responsiveness
- Page load times
- Image optimization
- CSS/JS minification
- Accessibility

**Run:** `npx playwright test tests/performance.spec.ts`

### 1️⃣3️⃣ Analytics Tests (analytics.spec.ts)
- Stock charts
- Technical indicators
- Portfolio charts
- Performance visualization
- Chart controls (zoom, reset)

**Run:** `npx playwright test tests/analytics.spec.ts`

## ✅ Test Execution Examples

### Run Authentication Tests Only
```bash
npx playwright test tests/auth.spec.ts
```

### Run Dashboard and Screener Tests
```bash
npx playwright test tests/dashboard.spec.ts tests/screener.spec.ts
```

### Run All Tests with Retry
```bash
npm test -- --retries 2
```

### Run Tests with Timeout
```bash
npx playwright test --timeout=60000
```

### Run Tests in Parallel
```bash
npx playwright test --workers=4
```

### Run Tests Sequentially
```bash
npx playwright test --workers=1
```

## 📊 Configuration

The tests are configured in `playwright.config.ts`:
- Base URL: https://www.screener.in
- Timeout: 120 seconds per test
- Navigation Timeout: 30 seconds
- Action Timeout: 30 seconds
- Reporter: HTML
- Test Directory: ./tests

## 📝 Test Credentials

**Account for Testing:**
- Email: kuruvila.mathew@outlook.com
- Password: Hater@123

**Note:** Use these credentials in test execution. Tests automatically log in with this account.

## 🔍 Key Testing Scenarios Covered

✅ **User Journeys**
- Complete login to logout flow
- Stock screening and filtering
- Watchlist management
- Portfolio tracking

✅ **Edge Cases**
- Empty watchlists
- No search results
- Network errors
- Form validation

✅ **Accessibility**
- Keyboard navigation
- Focus states
- Color contrast
- Alt text for images

✅ **Responsiveness**
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

✅ **Performance**
- Page load times
- Image optimization
- Resource caching
- Network throttling

## 📈 Viewing Test Reports

After running tests:

```bash
# View HTML report
npx playwright show-report

# The report will open in your browser showing:
# - Pass/fail status for each test
# - Execution time
# - Screenshots on failure
# - Video recordings (if enabled)
```

## 🆘 Troubleshooting

### Tests Failing
1. Ensure you have internet connection
2. Check if www.screener.in is accessible
3. Verify credentials are correct
4. Check for rate limiting (wait 5 minutes)
5. Run with `--debug` flag for detailed output

### Tests Running Slow
1. Reduce parallel workers: `--workers=1`
2. Check network connection
3. Try with `--headed` mode to see what's happening
4. Increase timeout: `--timeout=120000`

### Login Issues
1. Verify credentials: kuruvila.mathew@outlook.com / Hater@123
2. Check if account is locked
3. Try reset password
4. Clear browser cache

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Test Report Guide](https://playwright.dev/docs/test-reporters)
- [Debug Guide](https://playwright.dev/docs/debug)
- Test Configuration: [playwright.config.ts](./playwright.config.ts)
- Full Test Documentation: [TEST_SUITE_SUMMARY.md](./TEST_SUITE_SUMMARY.md)

## 🎯 Success Criteria

All 302+ tests should pass with:
- ✅ Valid user authentication
- ✅ All features working correctly
- ✅ Fast page loads (< 3 seconds)
- ✅ Responsive design across devices
- ✅ Proper error handling
- ✅ Accessibility compliance
