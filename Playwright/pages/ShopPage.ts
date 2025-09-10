import { Page } from '@playwright/test';

export class ShopPage {
  constructor(private page: Page) {}

  async addProductToCart(productName: string) {
    const products = this.page.locator('.card-title');
    const count = await products.count();
    for (let i = 0; i < count; i++) {
      const title = await products.nth(i).textContent();
      if (title?.trim() === productName) {
        await this.page.locator('.card-footer button').nth(i).click();
        break;
      }
    }
  }

  async goToCart() {
    await this.page.click('a.nav-link.btn.btn-primary');
  }
}
