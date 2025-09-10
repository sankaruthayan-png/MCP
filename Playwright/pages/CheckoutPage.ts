import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async isLoaded() {
    await expect(this.page.locator('input#country')).toBeVisible();
  }
}
