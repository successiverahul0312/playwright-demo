import { test, expect } from '@playwright/test';
import users from '../test-data/users.json';

// Without POM: all selectors and interactions are hardcoded inline in every test.
// If the selector for #username changes tomorrow, you must update it in every test.

test.describe.serial('Login Page (Without POM)', () => {

  test('should login successfully with valid credentials', async ({ page }) => {
    await page.goto('/login');

    await page.locator('#username').fill(users.validUser.username);
    await page.locator('#password').fill(users.validUser.password);
    await page.locator('button[type="submit"]').click();

    const flash = page.locator('#flash');
    await flash.waitFor({ state: 'visible' });
    expect(await flash.innerText()).toContain('You logged into a secure area!');
    expect(await page.locator('a[href="/logout"]').isVisible()).toBeTruthy();
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await page.goto('/login');

    // Same selectors repeated — if #username changes, fix it here too
    await page.locator('#username').fill(users.invalidUser.username);
    await page.locator('#password').fill(users.invalidUser.password);
    await page.locator('button[type="submit"]').click();

    const flash = page.locator('#flash');
    await flash.waitFor({ state: 'visible' });
    expect(await flash.isVisible()).toBeTruthy();
    expect(await flash.innerText()).toContain('Your username is invalid!');
  });

  test('should show error with empty credentials', async ({ page }) => {
    await page.goto('/login');

    // Same selectors repeated a third time
    await page.locator('#username').fill('');
    await page.locator('#password').fill('');
    await page.locator('button[type="submit"]').click();

    const flash = page.locator('#flash');
    await flash.waitFor({ state: 'visible' });
    expect(await flash.isVisible()).toBeTruthy();
  });

  test('should logout successfully after login', async ({ page }) => {
    await page.goto('/login');

    // Login steps copy-pasted again — no reuse, no single source of truth
    await page.locator('#username').fill(users.validUser.username);
    await page.locator('#password').fill(users.validUser.password);
    await page.locator('button[type="submit"]').click();

    // Logout — selector hardcoded inline
    await page.locator('a[href="/logout"]').click();

    const flash = page.locator('#flash');
    await flash.waitFor({ state: 'visible' });
    expect(await flash.innerText()).toContain('You logged out of the secure area!');
  });

});

/*
  Problems visible above — all solved by POM:

  1. DUPLICATION — page.locator('#username'), page.goto('/login'), and the
     flash-wait block appear in every single test. POM centralises them once.

  2. FRAGILE SELECTORS — if the submit button selector changes from
     'button[type="submit"]' to '#loginBtn', you must hunt down and fix every
     test file that references it. With POM you fix it in LoginPage.ts only.

  3. NO READABLE INTENT — raw Playwright calls like page.locator('#flash').innerText()
     don't communicate *what* is being checked. POM method names like
     loginPage.getFlashMessage() make the test read like a user story.

  4. NO REUSE — the four-line login sequence is copy-pasted in every test.
     POM wraps it in loginPage.login(username, password) — one call, one place.
*/
