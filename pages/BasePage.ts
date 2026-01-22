import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async acceptCookies() {
    const acceptButton = this.page.locator('button:has-text("Alle akzeptieren")');
    if (await acceptButton.isVisible()) {
      await acceptButton.click();
    }
  }
}
