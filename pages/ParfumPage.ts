import { Page, Locator } from '@playwright/test';

export class ParfumPage {
  readonly page: Page;
  readonly cookieAcceptBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cookieAcceptBtn = page.locator('button:has-text("Alle erlauben")');
  }

  async navigate() {
    await this.page.goto('https://www.douglas.de/de/c/parfum/01');
  }

  async acceptCookies() {
    try {
      await this.cookieAcceptBtn.waitFor({ timeout: 7000 });
      await this.cookieAcceptBtn.click();
      console.log('Cookies accepted');
    } catch {
      console.log('Cookie banner not shown');
    }
  }

 async applyFilter(criteria: string, value: string) {

  // Open filter dropdown
  const filterDropdown = this.page.locator(`//*[text()='${criteria}']`);

  await filterDropdown.scrollIntoViewIfNeeded();
  await filterDropdown.waitFor({ state: 'attached' });
  await filterDropdown.click({ force: true });

  // Locate value label
  // const valueLabel = this.page.locator(
  //   `//label[.//span[normalize-space()="${value}"]]`
  // );

  // await valueLabel.first().scrollIntoViewIfNeeded();
  // await valueLabel.first().waitFor({ state: 'attached' });

  // Click label (not checkbox icon)
  await this.page.locator(`//input[@id='${value}']`).click();

  // Apply products
  const applyBtn = this.page.locator("//button[contains(text(),'Produkte anzeigen')]");

  await applyBtn.scrollIntoViewIfNeeded();
  await applyBtn.waitFor({ state: 'attached' });
  await applyBtn.click({ force: true });

  // Wait for results update
 // await this.page.waitForLoadState('networkidle');
}


}
