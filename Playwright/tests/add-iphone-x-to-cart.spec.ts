
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ShopPage } from '../pages/ShopPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Add iPhone X to cart and verify', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const shopPage = new ShopPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login('rahulshettyacademy', 'learning');

  await shopPage.addProductToCart('iphone X');
  await shopPage.goToCart();

  const found = await cartPage.isProductInCart('iphone X');
  expect(found).toBeTruthy();

  await cartPage.proceedToCheckout();
  await checkoutPage.isLoaded();
});
