import { Page, Locator, expect } from '@playwright/test';

export class AdminPage {
  readonly page: Page;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly overviewTab: Locator;
  readonly ordersTab: Locator;
  readonly usersTab: Locator;
  readonly catalogTab: Locator;
  readonly payoutsTab: Locator;
  readonly logoutButton: Locator;
  
  // Orders Tab elements
  readonly dispatchProductNameInput: Locator;
  readonly dispatchPriceInput: Locator;
  readonly dispatchSellerSelect: Locator;
  readonly dispatchBuyerNameInput: Locator;
  readonly dispatchBuyerPhoneInput: Locator;
  readonly dispatchBuyerAddressInput: Locator;
  readonly dispatchButton: Locator;
  readonly dispatchRushCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.passwordInput = page.getByPlaceholder('Admin Password');
    this.loginButton = page.getByRole('button', { name: 'Login to Admin Dashboard' });
    this.overviewTab = page.getByRole('button', { name: 'Overview' });
    this.ordersTab = page.getByRole('button', { name: 'Orders Ledger' });
    this.usersTab = page.getByRole('button', { name: 'Makers & Sellers' });
    this.catalogTab = page.getByRole('button', { name: 'Product Catalog' });
    this.payoutsTab = page.getByRole('button', { name: 'Payouts & Backup' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });

    // Orders specific
    this.dispatchProductNameInput = page.getByPlaceholder('Product Name');
    this.dispatchPriceInput = page.getByPlaceholder('Price (₹)');
    this.dispatchSellerSelect = page.locator('select').first(); 
    this.dispatchRushCheckbox = page.getByLabel('🚀 Rush');
    this.dispatchBuyerNameInput = page.getByPlaceholder('Buyer Name');
    this.dispatchBuyerPhoneInput = page.getByPlaceholder('Buyer Phone');
    this.dispatchBuyerAddressInput = page.getByPlaceholder('Buyer Address');
    this.dispatchButton = page.getByRole('button', { name: 'Dispatch to Makers' });
  }

  async goto() {
    await this.page.goto('/admin');
  }

  async login(password: string = 'JHkFn7NPVaGydwxnt0g5r4sr') {
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await expect(this.page.getByRole('heading', { name: 'Backend ERP' })).toBeVisible();
  }

  async approveMaker(makerName: string) {
    await this.overviewTab.click();
    const makerRow = this.page.locator('div').filter({ hasText: new RegExp(`^${makerName}`) }).first();
    await makerRow.getByRole('button', { name: 'Approve' }).click();
  }

  async rejectMaker(makerName: string) {
    await this.overviewTab.click();
    const makerRow = this.page.locator('div').filter({ hasText: new RegExp(`^${makerName}`) }).first();
    await makerRow.getByRole('button', { name: 'Reject' }).click();
  }

  async dispatchOrder(productName: string, price: string, buyerName: string = 'Test Buyer', sellerName: string | null = 'Test Seller', isRush: boolean = false) {
    await this.ordersTab.click();
    await this.dispatchProductNameInput.fill(productName);
    await this.dispatchPriceInput.fill(price);
    if (sellerName) {
      await this.dispatchSellerSelect.selectOption({ label: `${sellerName} (Seller)` });
    } else {
      await this.dispatchSellerSelect.selectOption({ label: 'Official PrintLab Product' });
    }
    if (isRush) {
      await this.dispatchRushCheckbox.check();
    }
    await this.dispatchBuyerNameInput.fill(buyerName);
    await this.dispatchBuyerPhoneInput.fill('9999999999');
    await this.dispatchBuyerAddressInput.fill('Test Address, Pune');
    await this.dispatchButton.click();
  }

  async approveProduct(productName: string) {
    await this.catalogTab.click();
    const productCard = this.page.locator('div').filter({ hasText: productName }).first();
    await productCard.getByRole('button', { name: 'Approve' }).click();
  }

  async rejectProduct(productName: string) {
    await this.catalogTab.click();
    const productCard = this.page.locator('div').filter({ hasText: productName }).first();
    await productCard.getByRole('button', { name: 'Reject' }).click();
  }

  async banUser(userName: string, role: 'Maker' | 'Seller') {
    await this.usersTab.click();
    const section = this.page.locator('.plCard').filter({ hasText: `Manage ${role}s` });
    const userRow = section.locator('div').filter({ hasText: new RegExp(`^${userName}`) }).first();
    
    // Auto-accept the window.confirm dialog
    this.page.once('dialog', dialog => dialog.accept());
    await userRow.getByRole('button', { name: /Ban/ }).click();
  }

  async renewSeller(sellerName: string) {
    await this.usersTab.click();
    const section = this.page.locator('.plCard').filter({ hasText: 'Manage Sellers' });
    const userRow = section.locator('div').filter({ hasText: new RegExp(`^${sellerName}`) }).first();
    await userRow.getByRole('button', { name: /Renew/ }).click();
  }

  async cancelOrder(productName: string) {
    await this.ordersTab.click();
    const orderRow = this.page.locator('tr').filter({ hasText: productName }).first();
    await orderRow.getByRole('button', { name: 'Cancel' }).click();
  }

  async markRefundCompleted(orderId: string) {
    await this.payoutsTab.click();
    const row = this.page.locator('tr').filter({ hasText: orderId }).first();
    await row.getByRole('button', { name: 'Mark Refunded' }).click();
  }
}
