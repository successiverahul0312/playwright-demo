import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  async waitForPageLoad(): Promise<void> {
  
  }

  async getElement(selector: string, index=0): Promise<Locator> {
    return this.page.getByText("Login");
  }

  async isVisible(selector: string): Promise<boolean> {
    root:
    return this.page.locator(selector).locator("name").isVisible();
  }

  async clickElement(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  async fillInput(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  async getText(selector: string): Promise<string> {
    return this.page.locator(selector).innerText();
  }
}
