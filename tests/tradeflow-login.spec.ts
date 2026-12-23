
import { test, expect } from '@playwright/test';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { invalidLoginData } from '../test-data/login-test-data';

// Application URL
const appURL: string = pathToFileURL(
    resolve('app', 'index.html')
).href;

// Demo credentials
const username: string = 'trader01';
const password: string = 'TradeFlow123';

// Page objects
let loginPage: LoginPage;
let dashboardPage: DashboardPage;

// Common test setup
test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    await loginPage.navigate(appURL);
});

// Successful login
test('TC_LOGIN_001 - Verify successful login', async ({ page }) => {

    await loginPage.login(username, password);

    await expect(page).toHaveURL(/dashboard\.html$/);

    await expect(dashboardPage.dashboardHeading)
        .toBeVisible();
});

// Data-driven negative login tests
for (const data of invalidLoginData) {

    test(`${data.testCaseId} - ${data.scenario}`, async ({ page }) => {

        await loginPage.login(
            data.username,
            data.password
        );

        await expect(loginPage.errorMessage)
            .toHaveText(data.expectedError);

        await expect(page).toHaveURL(appURL);

        await expect(loginPage.signInButton)
            .toBeVisible();
    });
}

// Both fields empty
test('TC_LOGIN_005 - Verify both fields are mandatory', async ({ page }) => {

    await loginPage.clickSignIn();

    await expect(loginPage.invalidUsername)
        .toBeVisible();

    await expect(loginPage.invalidPassword)
        .toBeVisible();

    await expect(page).toHaveURL(appURL);
});

// Empty password
test('TC_LOGIN_006 - Verify empty password validation', async ({ page }) => {

    await loginPage.enterUsername(username);

    await loginPage.clickSignIn();

    await expect(loginPage.invalidPassword)
        .toBeVisible();

    await expect(page).toHaveURL(appURL);
});

// Password masking
test('TC_LOGIN_007 - Verify password masking', async () => {

    await loginPage.enterPassword(password);

    await expect(loginPage.passwordInput)
        .toHaveAttribute('type', 'password');
});

// Logout
test('TC_LOGIN_008 - Verify successful logout', async ({ page }) => {

    await loginPage.login(username, password);

    await expect(page).toHaveURL(/dashboard\.html$/);

    await dashboardPage.logout();

    await expect(page).toHaveURL(appURL);

    await expect(loginPage.signInButton)
        .toBeVisible();
});

// Login page elements
test('TC_LOGIN_009 - Verify login page elements', async ({ page }) => {

    await expect(page).toHaveTitle('TradeFlow - Login');

    await expect(loginPage.loginHeading)
        .toBeVisible();

    await expect(loginPage.usernameInput)
        .toBeVisible();

    await expect(loginPage.passwordInput)
        .toBeVisible();

    await expect(loginPage.signInButton)
        .toBeEnabled();
});

// Keyboard login
test('TC_LOGIN_010 - Verify login using Enter key', async ({ page }) => {

    await loginPage.loginWithKeyboard(
        username,
        password
    );

    await expect(page).toHaveURL(/dashboard\.html$/);

    await expect(dashboardPage.dashboardHeading)
        .toBeVisible();
});
