import { test, expect } from '@playwright/test';
import { AdminPage } from './pages/AdminPage';
import { SellerPage } from './pages/SellerPage';

test.describe('Financials, Payouts, & Refunds', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  test('Platform, Maker, and Seller splits are calculated, Admin processes refund', async ({ page }) => {
    const adminPage = new AdminPage(page);
    const sellerPage = new SellerPage(page);

    await sellerPage.goto();
    await sellerPage.login('Fin Seller', '1234');
    await sellerPage.addProduct('Fin Product', '1000');

    await adminPage.goto();
    await adminPage.login();
    await adminPage.approveProduct('Fin Product');

    // Admin dispatches
    await adminPage.dispatchOrder('Fin Product', '1000', 'Buyer', 'Fin Seller');

    // Check splits in Orders Ledger (1000 total: 400 Maker, 100 Seller, 500 Platform)
    await adminPage.ordersTab.click();
    const orderRow = page.locator('tr', { hasText: 'Fin Product' }).first();
    await expect(orderRow.getByText('₹500', { exact: true })).toBeVisible(); // Platform
    await expect(orderRow.getByText('₹400', { exact: true })).toBeVisible(); // Maker
    await expect(orderRow.getByText('₹100', { exact: true })).toBeVisible(); // Seller

    // Simulate verified payment (Admin dispatch auto-verifies, so it's true)
    // Cancel the order to trigger a refund
    await orderRow.getByRole('button', { name: 'Cancel' }).click();

    // Check Refunds tab
    await adminPage.payoutsTab.click();
    const refundRow = page.locator('tr', { hasText: '₹1,000' }).first();
    await expect(refundRow.getByText(/pending/i)).toBeVisible();
    await refundRow.getByRole('button', { name: 'Mark Refunded' }).click();
    await expect(refundRow.getByText(/refunded/i)).toBeVisible();
  });

  test('Admin processes payouts for Maker and Seller', async ({ page }) => {
    const adminPage = new AdminPage(page);
    
    // Inject some balances
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('pl_sellers', JSON.stringify([{ id: 'seller1', name: 'Payout Seller', pin: '1111', earnings: 1500 }]));
      localStorage.setItem('pl_makers', JSON.stringify([{ id: 'maker1', name: 'Payout Maker', pin: '2222', earnings: 2500 }]));
    });

    await adminPage.goto();
    await adminPage.login();
    
    // Mark Maker as paid
    await adminPage.usersTab.click();
    await page.getByRole('button', { name: 'Mark Paid ₹2500' }).click();
    
    // Mark Seller as paid
    await page.getByRole('button', { name: 'Mark Paid ₹1500' }).click();

    // Check Payouts ledger
    await adminPage.payoutsTab.click();
    
    // Expect 2 payouts
    await expect(page.getByText('Payout Maker').first()).toBeVisible();
    await expect(page.getByText('₹2,500')).toBeVisible();
    
    await expect(page.getByText('Payout Seller').first()).toBeVisible();
    await expect(page.getByText('₹1,500')).toBeVisible();
  });
});

