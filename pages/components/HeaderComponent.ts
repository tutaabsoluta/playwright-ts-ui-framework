import { Locator, Page } from '@playwright/test';

export class HeaderComponent {
    public readonly logo: Locator;
    public readonly productsLink: Locator;
    public readonly cartLink: Locator;
    public readonly signupLoginLink: Locator;
    public readonly loggedInAs: Locator;
    public readonly logoutLink: Locator;
    public readonly contactUsLink: Locator;
    public readonly testCasesLink: Locator;

    constructor(private readonly page: Page) {
        const header = page.locator('header');

        this.logo = header.locator('.logo.pull-left');
        this.productsLink = header.locator('[href="/products"]');
        this.cartLink = header.getByRole('link', { name: 'Cart' });
        this.signupLoginLink = header.locator('[href="/login"]');
        this.loggedInAs = header.locator('li').filter({ hasText: 'Logged in as' });
        this.logoutLink = header.locator('[href="/logout"]');
        this.contactUsLink = header.locator('[href="/contact_us"]');
        this.testCasesLink = header.locator('[href="/test_cases"]');
    }

    async goToTestCases() {
        await this.testCasesLink.click();
        await this.page.waitForURL(/\/test_cases/, { waitUntil: 'domcontentloaded' });
    }

    async goToContactUs() {
        await this.contactUsLink.click();
        await this.page.waitForURL(/\/contact_us/, { waitUntil: 'domcontentloaded' });
    }

    async logout() {
        await this.logoutLink.click();
        await this.page.waitForURL(/\/login/, { waitUntil: 'domcontentloaded' });
    }

    async goToProducts() {
        await this.productsLink.click();
        await this.page.waitForURL(/\/products/, { waitUntil: 'domcontentloaded' });
    }

    async goToCart() {
        await this.cartLink.click();
        await this.page.waitForURL(/\/view_cart/, { waitUntil: 'domcontentloaded' });
    }

    async goToSignupLogin() {
        await this.signupLoginLink.click();
        await this.page.waitForURL(/\/login/, { waitUntil: 'domcontentloaded' });
    }
}
