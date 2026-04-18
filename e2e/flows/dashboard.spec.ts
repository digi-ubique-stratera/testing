import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';

test.describe('Dashboard — Core Navigation', () => {
  let dashboard: DashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    await dashboard.navigateTo();
  });

  test('loads the dashboard with full layout', async () => {
    await dashboard.verifyLayoutSkeleton();
    await dashboard.verifyDashboardLoaded();
  });

  test('renders all 9 category cards', async () => {
    await dashboard.verifyCategoryCount(9);
  });

  test('displays the Digital Hub header branding', async ({ page }) => {
    await expect(page.getByText('Digital Hub')).toBeVisible();
    await expect(page.getByText('Zachary A.')).toBeVisible();
  });

  test('search input is visible and focusable', async () => {
    await expect(dashboard.searchInput).toBeVisible();
    await dashboard.searchInput.focus();
    await expect(dashboard.searchInput).toBeFocused();
  });

  test('tab switching works correctly', async ({ page }) => {
    // Switch to Collections
    await dashboard.clickTab('Collections');
    await expect(page.getByText('Collections content coming soon...')).toBeVisible();

    // Switch to Favorites
    await dashboard.clickTab('My Favorites');
    await expect(page.getByText('Favorites content coming soon...')).toBeVisible();

    // Switch back to Hub
    await dashboard.clickTab('My Hub');
    await expect(dashboard.hubNavigation).toBeVisible();
  });

  test('Factory Setup link navigates correctly', async ({ page }) => {
    await dashboard.clickCategoryItem('Factory Setup');
    await page.waitForURL(/factory-setup/);
    await expect(page).toHaveURL(/\/masters\/factory-setup/);
  });
});

test.describe('Dashboard — Responsive Design', () => {
  test('renders correctly on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 }); // iPhone X
    const dashboard = new DashboardPage(page);
    await dashboard.navigateTo();

    // Header should still be visible
    await expect(page.getByText('Digital Hub')).toBeVisible();

    // Category cards should be present (stacked on mobile)
    await dashboard.verifyCategoryCount(9);
  });

  test('renders correctly on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 }); // iPad
    const dashboard = new DashboardPage(page);
    await dashboard.navigateTo();

    await dashboard.verifyLayoutSkeleton();
    await dashboard.verifyDashboardLoaded();
  });
});

test.describe('Dashboard — Performance', () => {
  test('loads within 5 seconds', async ({ page }) => {
    const start = Date.now();
    const dashboard = new DashboardPage(page);
    await dashboard.navigateTo();
    await dashboard.verifyDashboardLoaded();
    const loadTime = Date.now() - start;

    expect(loadTime).toBeLessThan(5000);
  });

  test('no JavaScript errors on page load', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    const dashboard = new DashboardPage(page);
    await dashboard.navigateTo();
    await page.waitForTimeout(2000);

    expect(errors).toHaveLength(0);
  });
});
