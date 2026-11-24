import { test, expect } from '@playwright/test';
import { AdminPage } from './pages/AdminPage';
import { SellerPage } from './pages/SellerPage';
import { MakerPage } from './pages/MakerPage';

test.describe('Authentication & Access Control', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    // Clear localStorage for a clean slate
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  test('Seller Registration and Login', async ({ page }) => {
    const sellerPage = new SellerPage(page);
    await sellerPage.goto();
    await sellerPage.login('Auth Seller', '1234');
    await expect(page.getByRole('heading', { name: 'Seller Dashboard' })).toBeVisible();
    await expect(page.getByText('Active Store: Auth Seller')).toBeVisible();
  });

  test('Maker Registration and Login (with Printer Type)', async ({ page }) => {
    const makerPage = new MakerPage(page);
    await makerPage.goto();
    await makerPage.nameInput.fill('Auth Maker');
    await makerPage.pinInput.fill('5678');
    // We use the default dropdown option to prevent flaky selector timeouts
    await makerPage.loginButton.click();
    await expect(page.getByRole('heading', { name: 'Maker Dashboard' })).toBeVisible();
    await expect(page.getByText('FDM (PLA/PETG)')).toBeVisible();
  });

  test('Admin Login', async ({ page }) => {
    const adminPage = new AdminPage(page);
    await adminPage.goto();
    await adminPage.login('JHkFn7NPVaGydwxnt0g5r4sr');
    await expect(page.getByRole('heading', { name: 'Backend ERP' })).toBeVisible();
  });

  test('Login attempt with incorrect PIN/Password', async ({ page }) => {
    // Admin Bad Password
    const adminPage = new AdminPage(page);
    await adminPage.goto();
    await adminPage.passwordInput.fill('wrongpassword');
    await adminPage.loginButton.click();
    await expect(page.getByText('Incorrect password.')).toBeVisible();

    // Seller Bad PIN (first create user)
    const sellerPage = new SellerPage(page);
    await sellerPage.goto();
    await sellerPage.login('BadPinSeller', '1111');
    // Log out (button in header)
    await page.getByRole('button', { name: /Logout/ }).first().click();
    
    // Login with bad pin
    await sellerPage.login('BadPinSeller', '9999');
    await expect(page.getByText('Incorrect PIN.')).toBeVisible();
  });

  test('Login attempt by a banned Maker or Seller', async ({ page }) => {
    // 1. Create Maker
    const makerPage = new MakerPage(page);
    await makerPage.goto();
    await makerPage.login('Banned Maker', '1111');
    await page.getByRole('button', { name: /Logout/ }).first().click();

    // 2. Admin bans Maker
    const adminPage = new AdminPage(page);
    await adminPage.goto();
    await adminPage.login();
    await adminPage.banUser('Banned Maker', 'Maker');
    await page.getByRole('button', { name: /Logout/ }).first().click();

    // 3. Maker tries to login
    await makerPage.goto();
    await makerPage.login('Banned Maker', '1111');
    await expect(page.getByText('This account has been banned. Contact admin.')).toBeVisible();
  });
});
