import { test, expect } from '../../fixtures';

test.describe('Newsletter subscription', { tag: '@regression' }, () => {
    test('Should subscribe to the newsletter from the cart page footer', async ({ cartPage }) => {
        await cartPage.navigate('/');
        await cartPage.header.goToCart();

        await expect(cartPage.footer.subscriptionHeading).toBeVisible();
        await cartPage.footer.subscribe('qa.newsletter@mail.com');

        // The message is shown for 1.5 s only; web-first assertions catch it while it is visible
        await expect(cartPage.footer.subscribeSuccess).toHaveText('You have been successfully subscribed!');
    });
});
