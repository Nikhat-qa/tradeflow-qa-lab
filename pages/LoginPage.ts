
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;
    readonly errorMessage: Locator;
    readonly loginHeading: Locator;
readonly invalidUsername: Locator;
readonly invalidPassword: Locator;

    constructor(page: Page) {

        this.page = page;

        this.usernameInput = page.getByLabel('Username');

        this.passwordInput = page.getByLabel('Password');

        this.signInButton = page.getByRole('button', {
            name: 'Sign In'
        });

        this.errorMessage = page.getByRole('alert');
  this.loginHeading = page.getByRole('heading', {
    name: 'TradeFlow',
    exact: true
});

this.invalidUsername = page.locator('#username:invalid');

this.invalidPassword = page.locator('#password:invalid');
  
    }

    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async clickSignIn(): Promise<void> {
        await this.signInButton.click();
    }

    async login(
        username: string,
        password: string
    ): Promise<void> {

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickSignIn();
  

    }
    async loginWithKeyboard(
    username: string,
    password: string
): Promise<void> {

    await this.enterUsername(username);

    await this.enterPassword(password);

    await this.passwordInput.press('Enter');
}
}
