import { test, expect } from '../../fixtures';

test.describe('Contact us', { tag: '@regression' }, () => {
    test('Should submit the contact form with an attachment', async ({ contactUsPage }) => {
        await contactUsPage.navigate('/');
        await contactUsPage.header.goToContactUs();
        await expect(contactUsPage.heading).toBeVisible();

        await contactUsPage.fillForm({
            name: 'QA Automation',
            email: 'qa.automation@mail.com',
            subject: 'Order question',
            message: 'Hello, this message was sent by an automated Playwright test.',
            attachment: { name: 'note.txt', mimeType: 'text/plain', buffer: Buffer.from('Automated test attachment') },
        });
        await contactUsPage.submit();

        await expect(contactUsPage.successMessage).toHaveText(
            'Success! Your details have been submitted successfully.',
        );
        await expect(contactUsPage.homeButton).toBeVisible();
    });
});
