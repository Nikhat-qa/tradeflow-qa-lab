
const { test, expect } = require('@playwright/test');

test('Verify successful login', async ({ page }) => {

    // Step 1: Open the application
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter username
    await page.locator('#user-name').fill('standard_user');

    // Step 3: Enter password
    await page.locator('#password').fill('secret_sauce');

    // Step 4: Click Login
    await page.locator('#login-button').click();

    // Step 5: Verify successful login
    await expect(page).toHaveURL(/inventory/);

    // Step 6: Verify Products heading
    await expect(page.locator('.title')).toHaveText('Products');

});


test('Verify login with invalid password', async ({ page }) => {

    // Open application
    await page.goto('https://www.saucedemo.com/');

    // Enter valid username
    await page.locator('#user-name').fill('standard_user');

    // Enter incorrect password
    await page.locator('#password').fill('wrong_password');

    // Click login
    await page.locator('#login-button').click();

    // Verify error message
    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

});
