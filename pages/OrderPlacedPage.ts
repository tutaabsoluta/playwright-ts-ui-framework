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

    /** Clicks "Download Invoice" and returns the downloaded file's name and text. */
    async downloadInvoice(): Promise<{ fileName: string; content: string }> {
        const downloadPromise = this.page.waitForEvent('download');
        await this.downloadInvoiceLink.click();
        const download = await downloadPromise;

        const stream = await download.createReadStream();
        const chunks: Buffer[] = [];
        for await (const chunk of stream) chunks.push(chunk as Buffer);

        return { fileName: download.suggestedFilename(), content: Buffer.concat(chunks).toString('utf8') };
    }
}
