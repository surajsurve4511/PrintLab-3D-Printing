import { test, expect } from '@playwright/test';
import { AdminPage } from './pages/AdminPage';
import { SellerPage } from './pages/SellerPage';
import { MakerPage } from './pages/MakerPage';

test.describe('PrintLab Pune E2E Lifecycle', () => {
  // Use a single page/context for the entire flow to share localStorage
  test.use({ storageState: { cookies: [], origins: [] } });

  test('Full marketplace lifecycle: Seller lists -> Admin approves -> Admin dispatches -> Maker fulfills', async ({ page }) => {
    const sellerPage = new SellerPage(page);
    const adminPage = new AdminPage(page);
    const makerPage = new MakerPage(page);

    const productName = `Test Dragon ${Date.now()}`;
    const sellerName = 'Test Seller';
    const makerName = 'Test Maker';
    
    // 1. Maker Registration & Test Print Submission
    await test.step('Maker registers and submits test print', async () => {
      await makerPage.goto();
      await makerPage.login(makerName, '1234');
      await makerPage.submitTestPrint();
    });

    // 2. Admin Approves Maker
    await test.step('Admin approves maker', async () => {
      await adminPage.goto();
      await adminPage.login();
      await adminPage.approveMaker(makerName);
    });

    // 3. Seller Registers and Lists a Product
    await test.step('Seller registers and lists product', async () => {
      await sellerPage.goto();
      await sellerPage.login(sellerName, '5678');
      await sellerPage.addProduct(productName, '1500');
    });

    // 4. Admin Approves Product and Dispatches Order
    await test.step('Admin approves product and dispatches order', async () => {
      await adminPage.goto();
      // Need to re-login if state is cleared, but since we use same context it should persist if we didn't logout.
      // But the app checks memory/storage. Let's just click the tab if we are logged in.
      // We will re-login just in case context reset.
      try {
        await adminPage.login();
      } catch (e) {
        // Already logged in
      }
      await adminPage.approveProduct(productName);
      await adminPage.dispatchOrder(productName, '1500');
    });

    // 5. Maker Claims and Completes Job
    await test.step('Maker claims order and marks it printed', async () => {
      await makerPage.goto();
      try {
        await makerPage.login(makerName, '1234');
      } catch (e) {
        // Already logged in
      }
      await makerPage.claimJob(productName);
      // It moves to Active Jobs, now click Mark Printed
      await makerPage.markPrinted(productName);
    });

    // 6. Admin Marks Order Completed and Pays Out
    await test.step('Admin marks order completed and processes payout', async () => {
      await adminPage.goto();
      try {
        await adminPage.login();
      } catch (e) {}
      await adminPage.ordersTab.click();
      
      // Order is in 'printed' state, need to do QC Check -> Ship -> Deliver -> Complete
      const orderRow = page.locator('tr').filter({ hasText: productName }).first();
      await orderRow.getByRole('button', { name: 'QC Check' }).click();
      await orderRow.getByRole('button', { name: 'Ship' }).click();
      await orderRow.getByRole('button', { name: 'Deliver' }).click();
      await orderRow.getByRole('button', { name: 'Complete' }).click();

      await adminPage.usersTab.click();
      // Maker payout
      const makerSection = page.locator('.plCard').filter({ hasText: 'Manage Makers' });
      await makerSection.getByRole('button', { name: /Mark Paid/ }).first().click();
      
      // Seller payout
      const sellerSection = page.locator('.plCard').filter({ hasText: 'Manage Sellers' });
      await sellerSection.getByRole('button', { name: /Mark Paid/ }).first().click();
    });
  });

  test('Negative Cases - Invalid Auth', async ({ page }) => {
    const sellerPage = new SellerPage(page);
    const adminPage = new AdminPage(page);

    await test.step('Seller invalid PIN', async () => {
      await sellerPage.goto();
      // Clear localStorage for a clean slate
      await page.evaluate(() => window.localStorage.clear());
      await page.reload();
      
      // Attempt login with no PIN
      await page.getByPlaceholder('Enter your Store / Seller Name').fill('Fail Seller');
      await page.getByRole('button', { name: 'Create / Login Seller ID' }).click();
      await expect(page.getByText('Please enter your name and a 4-digit PIN.')).toBeVisible();
    });

    await test.step('Admin invalid password', async () => {
      await adminPage.goto();
      await adminPage.passwordInput.fill('wrongpassword');
      await adminPage.loginButton.click();
      await expect(page.getByText('Incorrect password.')).toBeVisible();
    });
  });
});
