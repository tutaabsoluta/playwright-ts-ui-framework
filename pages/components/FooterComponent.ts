import { Locator, Page } from '@playwright/test';

export class FooterComponent {
    public readonly subscriptionHeading: Locator;
    public readonly subscribeEmailInput: Locator;
    public readonly subscribeButton: Locator;
    public readonly subscribeSuccess: Locator;

    constructor(page: Page) {
        const footer = page.locator('#footer');

        this.subscriptionHeading = footer.getByRole('heading', { name: 'Subscription' });
        this.subscribeEmailInput = footer.locator('#susbscribe_email'); // sic: the site's id has a typo
        this.subscribeButton = footer.locator('#subscribe');
        this.subscribeSuccess = footer.locator('#success-subscribe');
    }

    async subscribe(email: string) {
        await this.subscribeEmailInput.fill(email);
        await this.subscribeButton.click();
    }
}
