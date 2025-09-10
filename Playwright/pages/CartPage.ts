import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async isProductInCart(productName: string): Promise<boolean> {
    const cartItems = this.page.locator('h4.media-heading');
    const cartCount = await cartItems.count();
    for (let i = 0; i < cartCount; i++) {
      const cartTitle = await cartItems.nth(i).textContent();
      if (cartTitle?.trim() === productName) {
        return true;
      }
    }
    return false;
  }

  async proceedToCheckout() {
    await this.page.click('button.btn.btn-success');
  }
}
