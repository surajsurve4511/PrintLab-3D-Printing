import { Page, Locator, expect } from '@playwright/test';

export class SellerPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly pinInput: Locator;
  readonly loginButton: Locator;
  readonly productNameInput: Locator;
  readonly productPriceInput: Locator;
  readonly listButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByPlaceholder('Enter your Store / Seller Name');
    this.pinInput = page.getByPlaceholder('4-Digit PIN');
    this.loginButton = page.getByRole('button', { name: 'Create / Login Seller ID' });
    this.productNameInput = page.getByPlaceholder('Product Name');
    this.productPriceInput = page.getByPlaceholder('Price (₹)');
    this.listButton = page.getByRole('button', { name: 'List on Marketplace' });
  }

  async goto() {
    await this.page.goto('/seller');
  }

  async login(name: string, pin: string) {
    await this.nameInput.fill(name);
    await this.pinInput.fill(pin);
    await this.loginButton.click();
  }

  async addProduct(name: string, price: string) {
    await this.productNameInput.fill(name);
    await this.productPriceInput.fill(price);
    await this.listButton.click();
  }

  async editProductPrice(productName: string, newPrice: string) {
    const productCard = this.page.locator('.plCard').filter({ hasText: 'My Products' }).locator('div', { hasText: productName }).first();
    await productCard.getByRole('button', { name: 'Edit product' }).click();
    
    const myProductsSection = this.page.locator('.plCard').filter({ hasText: 'My Products' });
    const editPriceInput = myProductsSection.getByPlaceholder('Price (₹)');
    await editPriceInput.fill(newPrice);
    await myProductsSection.getByRole('button', { name: 'Save' }).click();
  }

  async deleteProduct(productName: string) {
    const productCard = this.page.locator('.plCard').filter({ hasText: 'My Products' }).locator('div', { hasText: productName }).first();
    this.page.once('dialog', dialog => dialog.accept());
    await productCard.getByRole('button', { name: 'Delete product' }).click();
  }
}
