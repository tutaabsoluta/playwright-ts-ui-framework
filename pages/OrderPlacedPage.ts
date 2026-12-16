import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class OrderPlacedPage extends BasePage {
    public readonly orderPlacedHeading: Locator;
    public readonly confirmationMessage: Locator;
    public readonly downloadInvoiceLink: Locator;
    public readonly continueButton: Locator;

    constructor(page: Page) {
        super(page);

        this.orderPlacedHeading = page.locator('[data-qa="order-placed"]');
        this.confirmationMessage = page.getByText('Congratulations! Your order has been confirmed!');
        this.downloadInvoiceLink = page.getByRole('link', { name: 'Download Invoice' });
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    /**
     * Requests the invoice with the page's session and returns what the server sends.
     * Clicking the link and waiting for the 'download' event is unreliable on WebKit/Linux:
     * it renders the attachment inline instead of downloading it, so no download event fires.
     */
    async fetchInvoice(): Promise<{ status: number; disposition: string; content: string }> {
        const href = await this.downloadInvoiceLink.getAttribute('href');
        if (!href) throw new Error('The Download Invoice link has no href');

        const response = await this.page.request.get(href);
        return {
            status: response.status(),
            disposition: response.headers()['content-disposition'] ?? '',
            content: await response.text(),
        };
    }
}
