import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.page.goto('/');
  }

  async clickParfumCategory() {
    await this.page.locator('a:has-text("Parfum")').first().click();
  }
}
