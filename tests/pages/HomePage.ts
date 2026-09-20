import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async selectShopMode(modeName: string) {
    await this.page.getByRole('button', { name: modeName, exact: true }).click();
  }

  async startOrder(productName: string, isRush: boolean = false) {
    const productCard = this.page.locator('.plCard').filter({ hasText: productName }).first();
    if (isRush) {
      await this.page.locator('label', { hasText: 'Rush Order' }).click();
    }
    await productCard.getByRole('button', { name: isRush ? '🚀 Rush Order' : 'Order' }).click();
  }

  async fillCheckoutAndConfirm(name: string, phone: string, address: string) {
    await this.page.getByPlaceholder('Your Name *').fill(name);
    await this.page.getByPlaceholder('Phone Number *').fill(phone);
    await this.page.getByPlaceholder('Delivery Address *').fill(address);
    await this.page.getByRole('button', { name: '💳 Confirm & Pay' }).click();
  }

  async adminLogin(password: string) {
    await this.page.getByRole('button', { name: 'ADMIN', exact: true }).click();
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Unlock Panel' }).click();
  }

  async addGalleryPrint(name: string, category: string, imageUrl: string) {
    await this.page.getByPlaceholder('e.g. Gojo Satoru Figure').fill(name);
    await this.page.locator('select', { has: this.page.locator('option', { hasText: category }) }).first().selectOption(category);
    await this.page.getByPlaceholder('https://example.com/image.jpg').fill(imageUrl);
    await this.page.getByRole('button', { name: '✚ Add to Gallery' }).click();
  }
}
