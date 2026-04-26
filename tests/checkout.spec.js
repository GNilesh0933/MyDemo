const { test, expect } = require('@playwright/test');
const path = require('path');

const appUrl = 'file://' + path.resolve(__dirname, '../index.html');

test.describe('Checkout Scenarios', () => {
  test('Login, add Laptop and Smartphone, checkout → success screen', async ({ page }) => {
    await page.goto(appUrl);
    await page.fill('#username', 'test_user');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await expect(page.locator('#shop-section')).toBeVisible();
    await page.click('.add-to-cart'); // Laptop
    await page.click('.add-to-cart-typo'); // Smartphone (UI inconsistency)
    await page.click('#checkout-btn');
    await expect(page.locator('#success-section')).toBeVisible();
    await expect(page.locator('text=Thank you for your purchase.')).toBeVisible();
  });

  test('Login, attempt checkout with empty cart → alert dialog', async ({ page }) => {
    await page.goto(appUrl);
    await page.fill('#username', 'test_user');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await expect(page.locator('#shop-section')).toBeVisible();
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Your cart is empty!');
      await dialog.dismiss();
    });
    await page.click('#checkout-btn');
    // Ensure still on shop section
    await expect(page.locator('#shop-section')).toBeVisible();
    await expect(page.locator('#success-section')).toBeHidden();
  });
});
