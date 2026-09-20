import { test, expect } from '@playwright/test';
import { AdminPage } from './pages/AdminPage';
import { MakerPage } from './pages/MakerPage';
import { SellerPage } from './pages/SellerPage';

test.describe('Order & Marketplace Lifecycle', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  test('Rush order calculation and Full Standard Lifecycle', async ({ page }) => {
    // Same as e2e.spec.ts but tests Rush calculation
    const adminPage = new AdminPage(page);
    const makerPage = new MakerPage(page);
    const sellerPage = new SellerPage(page);
    
    await sellerPage.goto();
    await sellerPage.login('Lifecycle Seller', '1234');
    await sellerPage.addProduct('Rush Product', '1000');

    await makerPage.goto();
    await makerPage.login('Lifecycle Maker', '1234');
    await makerPage.submitTestPrint();

    await adminPage.goto();
    await adminPage.login();
    await adminPage.approveMaker('Lifecycle Maker');
    await adminPage.approveProduct('Rush Product');

    // Admin dispatches as rush order
    await adminPage.dispatchOrder('Rush Product', '1000', 'Rush Buyer', 'Lifecycle Seller', true);

    // Verify the price reflects 1.5x multiplier
    await adminPage.ordersTab.click();
    await expect(page.locator('tr', { hasText: 'Rush Product' }).first().getByText('₹1500')).toBeVisible();
  });

  test('Admin unclaims a stuck order from a Maker', async ({ page }) => {
    const adminPage = new AdminPage(page);
    const makerPage = new MakerPage(page);
    
    await makerPage.goto();
    await makerPage.login('Stuck Maker', '1234');
    await makerPage.submitTestPrint();

    await adminPage.goto();
    await adminPage.login();
    await adminPage.approveMaker('Stuck Maker');
    await adminPage.dispatchOrder('Stuck Product', '1000', 'Buyer', null);

    await makerPage.goto();
    try { await makerPage.login('Stuck Maker', '1234'); } catch(e) {}
    await makerPage.claimJob('Stuck Product');

    await adminPage.goto();
    try { await adminPage.login(); } catch(e) {}
    await adminPage.ordersTab.click();
    
    // Order is PRINTING, admin unclaims it
    const orderRow = page.locator('tr', { hasText: 'Stuck Product' }).first();
    await orderRow.getByRole('button', { name: 'Unclaim' }).click();

    // Order status should go back to pending
    await expect(orderRow.getByText('PENDING')).toBeVisible();
  });

  test('Order Return flow (Delivered → Returned → Cancelled)', async ({ page }) => {
    const adminPage = new AdminPage(page);
    
    await adminPage.goto();
    await adminPage.login();
    await adminPage.dispatchOrder('Return Product', '500', 'Return Buyer', null);
    
    // Move to Delivered directly using JS (since it's tedious to do the full UI clicking for this test)
    await page.evaluate(() => {
      const orders = JSON.parse(localStorage.getItem('pl_orders') || '[]');
      if (orders.length > 0) {
        orders[0].status = 'delivered';
        localStorage.setItem('pl_orders', JSON.stringify(orders));
      }
    });
    await page.reload();
    await adminPage.ordersTab.click();

    const orderRow = page.locator('tr', { hasText: 'Return Product' }).first();
    // Return
    await orderRow.getByRole('button', { name: 'Return' }).click();
    await expect(orderRow.getByText('RETURNED')).toBeVisible();

    // Cancel after return
    await orderRow.getByRole('button', { name: 'Cancel' }).click();
    await expect(orderRow.getByText('CANCELLED')).toBeVisible();
  });
});
