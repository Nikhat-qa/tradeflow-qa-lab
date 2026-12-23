
import { Page, Locator } from '@playwright/test';

export class DashboardPage {

    readonly page: Page;
    readonly dashboardHeading: Locator;
    readonly welcomeMessage: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.dashboardHeading = page.getByRole('heading', {
            name: 'TradeFlow Dashboard',
            exact: true
        });

        this.welcomeMessage = page.getByRole('heading', {
            name: 'Welcome to TradeFlow!',
            exact: true
        });

        this.logoutButton = page.getByRole('button', {
            name: 'Logout'
        });
    }

    async logout(): Promise<void> {
        await this.logoutButton.click();
    }
}
