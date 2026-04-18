import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import type { Page } from '@playwright/test';

/**
 * Dashboard Page Object Model — the main landing page.
 */
export class DashboardPage extends BasePage {
  readonly dashboardTabs: Locator;
  readonly hubTab: Locator;
  readonly favoritesTab: Locator;
  readonly searchInput: Locator;
  readonly categoryCards: Locator;
  readonly hubNavigation: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardTabs = page.locator('.dashboard-tabs');
    this.hubTab = page.getByRole('button', { name: 'My Hub' });
    this.favoritesTab = page.getByRole('button', { name: 'My Favorites' });
    this.searchInput = page.getByPlaceholder('Search...');
    this.categoryCards = page.locator('.category-card-header');
    this.hubNavigation = page.locator('.hub-navigation');
  }

  async navigateTo() {
    await this.goto('/');
  }

  async verifyDashboardLoaded() {
    await expect(this.dashboardTabs).toBeVisible();
    await expect(this.hubNavigation).toBeVisible();
    await expect(this.hubTab).toBeVisible();
  }

  async verifyCategoryCount(expected: number) {
    await expect(this.categoryCards).toHaveCount(expected);
  }

  async clickTab(tabName: string) {
    await this.page.getByRole('button', { name: tabName }).click();
  }

  async searchFor(query: string) {
    await this.searchInput.fill(query);
  }

  async clickCategoryItem(itemText: string) {
    await this.page.getByText(itemText, { exact: true }).click();
  }
}
