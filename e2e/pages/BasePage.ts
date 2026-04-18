import { Page, Locator, expect } from '@playwright/test';

/**
 * Base Page Object Model — shared behavior for all pages.
 * Every page-specific POM extends this class.
 */
export class BasePage {
  readonly page: Page;
  readonly header: Locator;
  readonly footer: Locator;
  readonly toolbar: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('header').first();
    this.footer = page.locator('footer').first();
    this.toolbar = page.locator('.toolbar-container').first();
  }

  /** Navigate to a path and wait for the page to be fully loaded */
  async goto(path: string) {
    await this.page.goto(path);
    await this.page.waitForLoadState('networkidle');
  }

  /** Verify the page layout skeleton is present */
  async verifyLayoutSkeleton() {
    await expect(this.header).toBeVisible();
    await expect(this.footer).toBeVisible();
  }

  /** Verify no uncaught JS errors on the page */
  async expectNoJSErrors() {
    const errors: string[] = [];
    this.page.on('pageerror', (error) => {
      errors.push(error.message);
    });

    // Give the page a moment to throw any async errors
    await this.page.waitForTimeout(1000);
    expect(errors).toHaveLength(0);
  }

  /** Take a named screenshot for visual regression */
  async takeSnapshot(name: string) {
    await expect(this.page).toHaveScreenshot(`${name}.png`, {
      maxDiffPixelRatio: 0.05,
    });
  }
}
