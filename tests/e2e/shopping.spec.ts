import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Tests', () => {
  test('should login, select iPhone X, add to cart and checkout successfully', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // Wait for the page to load
    await expect(page).toHaveTitle(/LoginPage/);

    // Fill in the username field
    const usernameInput = page.locator('input[id="username"]');
    await usernameInput.fill('rahulshettyacademy');

    // Fill in the password field
    const passwordInput = page.locator('input[type="password"]');
    await passwordInput.fill('learning');

    // Click the Sign In button
    const signInButton = page.locator('#signInBtn');
    await signInButton.click();

    // Wait for navigation to complete and verify successful login
    await page.waitForURL(/angularpractice/, { timeout: 5000 });

    // Verify we're on the products page
    await expect(page).toHaveURL(/angularpractice/);

    // Wait for products to load
    await page.waitForTimeout(1000);

    // Find the iPhone X product and its Add button
    // The button contains just "Add " text
    const iPhoneXHeading = page.locator('h4:has-text("iphone X")');
    await iPhoneXHeading.scrollIntoViewIfNeeded();

    // Get the Add button for iPhone X (it's in the same app-card)
    const productCard = iPhoneXHeading.locator('xpath=ancestor::app-card');
    const addButton = productCard.locator('button').first();
    await addButton.click();

    // Wait for the product to be added
    await page.waitForTimeout(1000);

    // Navigate to the cart by clicking the Checkout link
    const checkoutLink = page.locator('a:has-text("Checkout")').first();
    await checkoutLink.click();

    // Wait for cart page to load - wait for the table to appear
    await page.waitForSelector('table', { timeout: 5000 });
    await page.waitForTimeout(1000);

    // Verify iPhone X is in the cart
    const cartProduct = page.locator('text=/iphone X/i');
    await expect(cartProduct).toBeVisible();

    // Click the Checkout button to proceed
    const proceedCheckoutButton = page.locator('text=Checkout').filter({ hasText: 'Checkout' }).first();
    await proceedCheckoutButton.click();

    // Wait for checkout page to load
    await page.waitForTimeout(1000);

    // Fill in checkout details - Country field (delivery location)
    const countryInput = page.locator('input').filter({ hasAttribute: 'placeholder', hasAttribute: 'type' }).first();
    if (await countryInput.isVisible().catch(() => false)) {
      await countryInput.fill('United States');
    } else {
      // Try with different selectors
      const inputs = page.locator('input');
      for (let i = 0; i < await inputs.count(); i++) {
        const input = inputs.nth(i);
        const type = await input.getAttribute('type');
        if (!type || type === 'text') {
          await input.fill('United States');
          break;
        }
      }
    }

    // Wait for country suggestion dropdown
    await page.waitForTimeout(500);

    // Select from dropdown if available
    const countryOption = page.locator('text=United States').first();
    const isVisible = await countryOption.isVisible().catch(() => false);
    if (isVisible) {
      await countryOption.click();
    }

    // Check the "Terms and Conditions" checkbox if not already checked
    const termsCheckbox = page.locator('input[type="checkbox"]');
    const isChecked = await termsCheckbox.isChecked();
    if (!isChecked) {
      // Click the label instead to avoid interception issues
      const checkboxLabel = page.locator('label[for="checkbox2"]');
      await checkboxLabel.click();
    }

    // Click the Purchase button
    const purchaseButton = page.getByRole('button', { name: 'Purchase' });
    await purchaseButton.click();

    // Wait for success message
    await page.waitForTimeout(2000);

    // Verify success message is displayed
    const successMessage = page.locator('text=/Success|successful|order placed|Thank|completed/i');
    await expect(successMessage).toBeVisible();

    console.log('✓ Successfully completed: Login -> Select iPhone X -> Add to Cart -> Checkout -> Purchase');
  });
});
