import { test, expect } from '@playwright/test';

// Test: Login, add iPhone X to cart, checkout, and confirm product in cart

test('Login and add iPhone X to cart', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill in login credentials
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');

  // Select user type (if required)
  await page.click('input[value="user"]');
  await page.click('#okayBtn');

  // Click sign in
  await page.click('#signInBtn');

  // Wait for navigation to products page
  await page.waitForSelector('.card-title');

  // Find iPhone X product and add to cart
  const products = await page.$$('.card-title');
  for (let i = 0; i < products.length; i++) {
    const title = await products[i].textContent();
    if (title?.trim() === 'iphone X') {
      // Add to cart button is in the same card
      const addToCartBtn = await products[i].locator('xpath=..').locator('text=Add').first();
      await addToCartBtn.click();
      break;
    }
  }

  // Click checkout (cart)
  await page.click('a.nav-link.btn.btn-primary');

  // Confirm product is in cart
  const cartItems = await page.$$('.media-body h4 a');
  let found = false;
  for (const item of cartItems) {
    const name = await item.textContent();
    if (name?.trim() === 'iphone X') {
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();
});
