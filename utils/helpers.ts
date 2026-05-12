import { Page } from '@playwright/test';

export async function takeScreenshot(page: Page, name: string): Promise<void> {
  await page.screenshot({ path: `screenshots/${name}-${Date.now()}.png`, fullPage: true });
}

export function randomString(length = 8): string {
  return Math.random().toString(36).substring(2, 2 + length);
}

export async function waitForUrl(page: Page, urlPattern: string | RegExp, timeout = 10000): Promise<void> {
  await page.waitForURL(urlPattern, { timeout });
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}
