import { test, expect } from '@playwright/test';
import { AdminPage } from './pages/AdminPage';
import { MakerPage } from './pages/MakerPage';

test.describe('Admin Management & Data', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  test('Admin bans a Maker, active orders automatically unclaim', async ({ page }) => {
    const adminPage = new AdminPage(page);
    const makerPage = new MakerPage(page);
    
    await makerPage.goto();
    await makerPage.login('BanMaker', '1234');
    await makerPage.submitTestPrint();

    await adminPage.goto();
    await adminPage.login();
    await adminPage.approveMaker('BanMaker');
    await adminPage.dispatchOrder('Ban Product', '500', 'Buyer', null);

    // Maker claims it
    await makerPage.goto();
    try { await makerPage.login('BanMaker', '1234'); } catch(e) {}
    await makerPage.claimJob('Ban Product');

    // Admin bans Maker
    await adminPage.goto();
    try { await adminPage.login(); } catch(e) {}
    await adminPage.banUser('BanMaker', 'Maker');

    // Check that the order is no longer claimed (should be PENDING)
    await adminPage.ordersTab.click();
    const orderRow = page.locator('tr', { hasText: 'Ban Product' }).first();
    await expect(orderRow.getByText('PENDING')).toBeVisible();
  });
});
