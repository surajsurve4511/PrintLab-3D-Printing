import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Marketplace & Home Page Flows', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  test('Browse products and filter by Shop Modes', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    // Verify all prints mode
    await expect(page.locator('.plCard').first()).toBeVisible();

    // Select "Trending Now"
    await homePage.selectShopMode('Trending Now');
    await expect(page.locator('.plCard', { hasText: 'AI Photo-to-Figure' }).first()).toBeVisible();
    
    // Select "Kitchen"
    await homePage.selectShopMode('Kitchen');
    await expect(page.locator('.plCard', { hasText: 'Kitchen Organizers' }).first()).toBeVisible();
  });

  test('Mock Razorpay Checkout Flow', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    // Inject Razorpay Mock
    await page.evaluate(() => {
      (window as any).Razorpay = class {
        options: any;
        constructor(options: any) {
          this.options = options;
        }
        open() {
          this.options.handler({ razorpay_payment_id: 'pay_mock123' });
        }
      };
    });

    // Start checkout
    await homePage.startOrder('Kitchen Organizers', false);

    // Verify modal is open
    await expect(page.getByText('Complete Your Order')).toBeVisible();

    // Fill form and submit
    await homePage.fillCheckoutAndConfirm('Test Buyer', '9876543210', '123 Fake Street');

    // Verify success modal
    await expect(page.getByText('Order Placed Successfully!')).toBeVisible();
    await expect(page.getByText('pay_mock123')).toBeVisible();

    // Close modal
    await page.getByRole('button', { name: 'Done — Track My Order' }).click();
  });

  test('Admin panel on Home Page - Add Gallery Print', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    // Login
    await homePage.adminLogin('JHkFn7NPVaGydwxnt0g5r4sr');

    // Verify Admin Dashboard is visible
    await expect(page.getByText('WEBSITE SETTINGS')).toBeVisible();

    // Add Gallery Print
    const testImageUrl = 'https://picsum.photos/200';
    await homePage.addGalleryPrint('Test Gallery Figure', 'Anime & Manga', testImageUrl);

    // Verify success toast and gallery update
    await expect(page.getByText('Print added to gallery!')).toBeVisible();
    await expect(page.getByText('Test Gallery Figure').first()).toBeVisible();
    
    // Verify image in gallery
    const images = await page.locator('img').all();
    let found = false;
    for (const img of images) {
      const src = await img.getAttribute('src');
      if (src === testImageUrl) {
        found = true;
        break;
      }
    }
    expect(found).toBeTruthy();
  });
});
