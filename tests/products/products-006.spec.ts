import { test, expect } from '../../fixtures';

test.describe('Products', { tag: '@regression' }, () => {
    test('Should submit a product review', async ({ productsPage, productDetailsPage }) => {
        await productsPage.navigate('/');
        await productsPage.header.goToProducts();
        await productsPage.viewProduct('1');

        await productDetailsPage.submitReview({
            name: 'QA Automation',
            email: 'qa.automation@mail.com',
            text: 'Great quality, submitted by an automated Playwright test.',
        });

        // The message is shown for 2 s and the form is cleared afterwards
        await expect(productDetailsPage.reviewSuccess).toContainText('Thank you for your review.');
        await expect(productDetailsPage.reviewTextInput).toBeEmpty();
    });
});
