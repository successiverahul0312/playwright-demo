import { Page, Locator,expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  flashMessage: Locator;
  logoutButton: Locator;
  heading: Locator;

  constructor(page: Page) {
    super(page)
    this.flashMessage = page.locator('#flash');
    this.logoutButton = page.locator('a[href="/logout"]');
    this.heading = page.locator('h2');
  }

  async getFlashMessage(): Promise<string> {
    await this.flashMessage.waitFor({ state: 'visible' });
    return this.flashMessage.innerText();
  }

  async verifySuccessMessage(expectedMessage: string) {
    const flashMessage = await this.getFlashMessage();
    expect(flashMessage).toContain(expectedMessage);
  }

  async isLogoutButtonVisible(): Promise<boolean> {
    return this.logoutButton.isVisible();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  async getHeadingText(): Promise<string> {
    return this.heading.innerText();
  }
}
