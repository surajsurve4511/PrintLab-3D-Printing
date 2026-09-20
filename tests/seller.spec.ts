import { test, expect } from '@playwright/test';
import { AdminPage } from './pages/AdminPage';
import { SellerPage } from './pages/SellerPage';

test.describe('Seller Workflows', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  test('Seller adds, edits, and deletes a product', async ({ page }) => {
    const sellerPage = new SellerPage(page);
    await sellerPage.goto();
    await sellerPage.login('Test Seller', '1234');
    
    // Add Product
    await sellerPage.addProduct('Cool Vase', '150');
    await expect(page.getByText('Pending Review')).toBeVisible();

    // Edit Product
    await sellerPage.editProductPrice('Cool Vase', '200');
    await expect(page.getByText('₹200')).toBeVisible();

    // Delete Product
    await sellerPage.deleteProduct('Cool Vase');
    await expect(page.getByText('₹200')).toHaveCount(0);
  });

  test('Seller attempts to list a product with invalid/negative price', async ({ page }) => {
    const sellerPage = new SellerPage(page);
    await sellerPage.goto();
    await sellerPage.login('Test Seller', '1234');
    
    // Invalid price
    await sellerPage.addProduct('Bad Price Product', '-50');
    await expect(page.getByText('Price must be a positive number.')).toBeVisible();
  });

  test('Editing an approved product resets its status to pending_review', async ({ page }) => {
    const sellerPage = new SellerPage(page);
    const adminPage = new AdminPage(page);

    await sellerPage.goto();
    await sellerPage.login('Test Seller', '1234');
    await sellerPage.addProduct('Reset Status Product', '500');

    // Admin approves
    await adminPage.goto();
    await adminPage.login();
    await adminPage.approveProduct('Reset Status Product');

    // Seller edits
    await sellerPage.goto();
    try { await sellerPage.login('Test Seller', '1234'); } catch(e) {}
    // Assert it was approved
    await expect(page.locator('div', { hasText: 'Reset Status Product' }).first().getByText('✓ Approved')).toBeVisible();
    
    await sellerPage.editProductPrice('Reset Status Product', '600');
    
    // Assert it went back to pending
    await expect(page.locator('div', { hasText: 'Reset Status Product' }).first().getByText('⏳ Pending Review')).toBeVisible();
  });

  test('Seller with an expired subscription attempts to add a product (should be blocked)', async ({ page }) => {
    const sellerPage = new SellerPage(page);
    await sellerPage.goto();
    await sellerPage.login('Expired Seller', '1234');

    // Force expire the subscription via evaluate
    await page.evaluate(() => {
      const sellers = JSON.parse(localStorage.getItem('pl_sellers') || '[]');
      if (sellers.length > 0) {
        sellers[0].subscriptionEnd = Date.now() - 1000; // Expired
        localStorage.setItem('pl_sellers', JSON.stringify(sellers));
      }
    });
    await page.reload();

    await expect(page.getByText('Subscription Expired')).toBeVisible();
    await expect(page.getByRole('button', { name: 'List on Marketplace' })).toHaveCount(0);
  });

  test('Banned Seller attempts to login (should be blocked)', async ({ page }) => {
    // 1. Create Seller
    const sellerPage = new SellerPage(page);
    await sellerPage.goto();
    await sellerPage.login('Banned Seller Auth', '1111');
    await page.getByRole('button', { name: /Logout/ }).first().click();

    // 2. Admin bans Seller
    const adminPage = new AdminPage(page);
    await adminPage.goto();
    await adminPage.login();
    await adminPage.banUser('Banned Seller Auth', 'Seller');
    await page.getByRole('button', { name: /Logout/ }).first().click();

    // 3. Seller tries to login
    await sellerPage.goto();
    await sellerPage.login('Banned Seller Auth', '1111');
    await expect(page.getByText('This account has been banned. Contact admin.')).toBeVisible();
  });
});

