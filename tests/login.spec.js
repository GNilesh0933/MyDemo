const { test, expect } = require('@playwright/test');
const path = require('path');

const appUrl = 'file://' + path.resolve(__dirname, '../index.html');

test.describe('Login Scenarios', () => {
  test('Valid login with test_user/password123 shows products', async ({ page }) => {
    await page.goto(appUrl);
    await page.fill('#username', 'test_user');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await expect(page.locator('#shop-section')).toBeVisible();
    await expect(page.locator('.product-name', { hasText: 'Laptop' })).toBeVisible();
    await expect(page.locator('.product-name', { hasText: 'Smartphone' })).toBeVisible();
  });

  test('Invalid login shows error message', async ({ page }) => {
    await page.goto(appUrl);
    await page.fill('#username', 'wrong_user');
    await page.fill('#password', 'wrongpass');
    await page.click('button[type="submit"]');
    await expect(page.locator('#login-error')).toHaveText('Invalid credentials.');
    await expect(page.locator('#shop-section')).toBeHidden();
  });

  test('Admin login with any password (intentional bug) shows products', async ({ page }) => {
    await page.goto(appUrl);
    await page.fill('#username', 'admin');
    await page.fill('#password', 'anything');
    await page.click('button[type="submit"]');
    await expect(page.locator('#shop-section')).toBeVisible();
    await expect(page.locator('.product-name', { hasText: 'Laptop' })).toBeVisible();
    await expect(page.locator('.product-name', { hasText: 'Smartphone' })).toBeVisible();
  });
});
