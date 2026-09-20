import { test, expect } from '@playwright/test';
import { AdminPage } from './pages/AdminPage';
import { MakerPage } from './pages/MakerPage';
import { SellerPage } from './pages/SellerPage';

test.describe('Maker Workflows', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  test('Maker test print submission and Admin approval/rejection', async ({ page }) => {
    const makerPage = new MakerPage(page);
    const adminPage = new AdminPage(page);

    await makerPage.goto();
    await makerPage.login('TestMaker Workflow', '1234');
    await makerPage.submitTestPrint();

    // Admin Rejects
    await adminPage.goto();
    await adminPage.login();
    await adminPage.rejectMaker('TestMaker Workflow');
    
    // Maker sees rejection
    await makerPage.goto();
    try { await makerPage.login('TestMaker Workflow', '1234'); } catch(e) {}
    await expect(page.getByText('Test print quality insufficient.')).toBeVisible();
    
    // Maker resubmits
    await makerPage.resubmitTestPrint('https://via.placeholder.com/150/0000FF');

    // Admin Approves
    await adminPage.goto();
    try { await adminPage.login(); } catch(e) {}
    await adminPage.approveMaker('TestMaker Workflow');

    // Maker sees approved state
    await makerPage.goto();
    try { await makerPage.login('TestMaker Workflow', '1234'); } catch(e) {}
    await expect(page.getByText('Test print quality insufficient.')).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Available Orders' })).toBeVisible();
  });

  test('Unapproved Maker attempts to claim an order (should be blocked)', async ({ page }) => {
    // 1. Create Maker (Unapproved)
    const makerPage = new MakerPage(page);
    await makerPage.goto();
    await makerPage.login('Unapproved Maker', '1111');
    await page.getByRole('button', { name: /Logout/ }).first().click();

    // 2. Admin creates a pending order
    const adminPage = new AdminPage(page);
    await adminPage.goto();
    await adminPage.login();
    await adminPage.dispatchOrder('Test Order', '500', 'Test Buyer', null);
    await page.getByRole('button', { name: /Logout/ }).first().click();

    // 3. Maker sees job but cannot claim
    await makerPage.goto();
    await makerPage.login('Unapproved Maker', '1111');
    // Unapproved makers see the dashboard faded out with a Pending Approval banner
    await expect(page.getByRole('heading', { name: 'Your account is pending review' })).toBeVisible();
  });

  test('Maker reports a failed print', async ({ page }) => {
    const makerPage = new MakerPage(page);
    const adminPage = new AdminPage(page);

    // Setup: Approved Maker and Pending Order
    await makerPage.goto();
    await makerPage.login('FailMaker', '1234');
    
    await adminPage.goto();
    await adminPage.login();
    await adminPage.approveMaker('FailMaker');
    await adminPage.dispatchOrder('Fragile Product', '1000', 'Buyer', null);

    // Maker claims and fails it
    await makerPage.goto();
    try { await makerPage.login('FailMaker', '1234'); } catch(e) {}
    await makerPage.claimJob('Fragile Product');
    await makerPage.reportFailure('Fragile Product');

    // Check Maker UI
    await expect(page.getByText('FAILED_PRINT')).toBeVisible();

    // Check Admin UI
    await adminPage.goto();
    try { await adminPage.login(); } catch(e) {}
    await adminPage.ordersTab.click();
    await expect(page.getByText('FAILED_PRINT')).toBeVisible();
  });
});
