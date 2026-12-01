import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type ContactMessage = {
    name: string;
    email: string;
    subject: string;
    message: string;
    attachment?: { name: string; mimeType: string; buffer: Buffer };
};

export class ContactUsPage extends BasePage {
    public readonly heading: Locator;
    public readonly nameInput: Locator;
    public readonly emailInput: Locator;
    public readonly subjectInput: Locator;
    public readonly messageInput: Locator;
    public readonly fileInput: Locator;
    public readonly submitButton: Locator;
    public readonly successMessage: Locator;
    public readonly homeButton: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', { name: 'Get In Touch' });
        this.nameInput = page.locator('[data-qa="name"]');
        this.emailInput = page.locator('[data-qa="email"]');
        this.subjectInput = page.locator('[data-qa="subject"]');
        this.messageInput = page.locator('[data-qa="message"]');
        this.fileInput = page.locator('input[name="upload_file"]');
        this.submitButton = page.locator('[data-qa="submit-button"]');
        this.successMessage = page.locator('#contact-page .status.alert-success');
        this.homeButton = page.locator('#form-section').getByRole('link', { name: 'Home' });
    }

    async fillForm({ name, email, subject, message, attachment }: ContactMessage) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.subjectInput.fill(subject);
        await this.messageInput.fill(message);
        if (attachment) await this.fileInput.setInputFiles(attachment);
    }

    /** Submits the form and accepts the browser's "Press OK to proceed!" confirm dialog. */
    async submit() {
        this.page.once('dialog', (dialog) => dialog.accept());
        await this.submitButton.click();
    }
}
