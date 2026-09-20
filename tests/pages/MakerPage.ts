import { Page, Locator, expect } from '@playwright/test';

export class MakerPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly pinInput: Locator;
  readonly printerTypeSelect: Locator;
  readonly loginButton: Locator;
  readonly submitTestPrintInput: Locator;
  readonly submitTestPrintButton: Locator;
  
  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByPlaceholder('Your Name / Studio Name');
    this.pinInput = page.getByPlaceholder('4-Digit PIN');
    this.printerTypeSelect = page.locator('select');
    this.loginButton = page.getByRole('button', { name: 'Join / Login as Maker' });
    this.submitTestPrintInput = page.getByPlaceholder('Enter image URL of your test print');
    this.submitTestPrintButton = page.getByRole('button', { name: 'Submit Proof' });
  }

  async goto() {
    await this.page.goto('/maker');
  }

  async login(name: string, pin: string) {
    await this.nameInput.fill(name);
    await this.pinInput.fill(pin);
    await this.loginButton.click();
  }

  async submitTestPrint(url: string = 'https://via.placeholder.com/150') {
    await this.submitTestPrintInput.fill(url);
    await this.submitTestPrintButton.click();
  }

  async resubmitTestPrint(url: string = 'https://via.placeholder.com/150/0000FF') {
    await this.page.getByPlaceholder('Enter new test print image URL').fill(url);
    await this.page.getByRole('button', { name: 'Re-Submit' }).click();
  }

  async claimJob(productName: string) {
    const jobRow = this.page.locator('div').filter({ hasText: productName }).first();
    await jobRow.getByRole('button', { name: 'Claim Job' }).click();
  }

  async markPrinted(productName: string) {
    const activeJobRow = this.page.locator('div').filter({ hasText: productName }).first();
    await activeJobRow.getByRole('button', { name: 'Mark Printed' }).click();
  }

  async reportFailure(productName: string) {
    const activeJobRow = this.page.locator('div').filter({ hasText: productName }).first();
    await activeJobRow.getByRole('button', { name: 'Report Failure' }).click();
  }
}
